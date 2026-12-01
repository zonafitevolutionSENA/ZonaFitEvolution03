const biometriaService = require('./biometria.service');
const membresiaRepository = require('../repositories/membresia.repository');
const clienteRepository = require('../repositories/cliente.repository');
const registroAccesoRepository = require('../repositories/registroAcceso.repository');
const obtenerEstado = require('../estadosAcceso/estadoAcceso.factory');
const ErrorDominio = require('../utils/errores');
const { hoyISO, sumarDias } = require('../utils/fechas');
const { esTiquetera } = require('../estadosAcceso/estadoActivo');

// Minutos en que una nueva lectura del mismo socio cuenta como el mismo ingreso
const VENTANA_MISMO_INGRESO_MIN = 30;
// Meses que se conserva el historial de accesos (DAT-05)
const RETENCION_HISTORIAL_MESES = 3;
// Misma regla de la cédula que el registro de clientes: solo números, de 6 a 15 dígitos
const REGEX_CEDULA = /^\d{6,15}$/;

async function validarAcceso({ signal } = {}) {
  let cliente;

  try {
    cliente = await biometriaService.identificarPorHuella({ signal });
  } catch (error) {
    if (signal?.aborted) throw new ErrorDominio('Lectura cancelada', 499);
    if (error instanceof ErrorDominio && error.status === 404) {
      await registroAccesoRepository.crear({
        cliente_id: null,
        resultado: 'denegado',
        motivo: 'Huella no reconocida'
      });
      throw new ErrorDominio('Huella no reconocida', 404);
    }
    throw error;
  }

  if (signal?.aborted) throw new ErrorDominio('Lectura cancelada', 499);
  return evaluarIngreso(cliente, { signal });
}

// Contingencia cuando la huella falla o el lector no responde: la recepción digita la cédula del socio
// en la pantalla de ingreso. Se aplican las mismas reglas que con la huella.
async function validarPorCedula(cedula) {
  const valor = String(cedula ?? '').trim();
  if (!REGEX_CEDULA.test(valor)) throw new ErrorDominio('La cédula debe tener entre 6 y 15 dígitos', 400);

  const cliente = await clienteRepository.obtenerPorCedula(valor);
  if (!cliente) {
    await registroAccesoRepository.crear({
      cliente_id: null,
      resultado: 'denegado',
      motivo: 'Por cédula: cédula no registrada'
    });
    throw new ErrorDominio('Cédula no registrada', 404);
  }
  return evaluarIngreso(cliente, { origen: 'cedula' });
}

// Reglas de ingreso comunes a la huella y a la cédula: estado de la membresía, un ingreso por día y tiquetera.
// `origen: 'cedula'` marca el registro del historial como ingreso manual.
async function evaluarIngreso(cliente, { signal, origen } = {}) {
  // Quien entra por huella ya la tiene registrada; por cédula se consulta (para invitar a registrarla)
  const datosCliente = {
    id: cliente.id,
    nombre: cliente.nombre,
    cedula: cliente.cedula,
    tiene_huella: origen === 'cedula' ? Boolean(cliente.tiene_huella) : true
  };
  const membresia = await membresiaRepository.obtenerUltimaPorCliente(cliente.id);
  if (signal?.aborted) throw new ErrorDominio('Lectura cancelada', 499);
  const estado = obtenerEstado(membresia);
  let evaluacion = estado.evaluar(membresia);
  let detalle = {};

  // Un solo ingreso por día en cualquier plan (CR-008). Si el socio vuelve a poner el dedo dentro de la
  // ventana de gracia, se toma como el mismo ingreso (lectura repetida): se permite sin registrar otro
  // ingreso ni descontar nada. Pasada la ventana, se niega.
  let ingresoDeHoy = null;
  if (evaluacion.permitido) {
    ingresoDeHoy = await registroAccesoRepository.obtenerPrimerIngresoDeHoy(cliente.id);
    if (signal?.aborted) throw new ErrorDominio('Lectura cancelada', 499);
  }
  if (ingresoDeHoy && ingresoDeHoy.minutos < VENTANA_MISMO_INGRESO_MIN) {
    return {
      cliente: datosCliente,
      permitido: true,
      motivo: `Ingreso ya registrado hoy a las ${ingresoDeHoy.hora}`
    };
  }
  if (ingresoDeHoy) {
    evaluacion = { permitido: false, motivo: `Ya ingresó hoy a las ${ingresoDeHoy.hora}: solo se permite un ingreso por día` };
  }

  // Tiquetera: el ingreso del día descuenta UN ingreso (en el primero fija además el vencimiento)
  if (evaluacion.permitido && esTiquetera(membresia)) {
    const hoy = hoyISO();
    const ultimo = membresia.fecha_ultimo_ingreso ? String(membresia.fecha_ultimo_ingreso).slice(0, 10) : null;
    const vence = membresia.fecha_fin ? String(membresia.fecha_fin).slice(0, 10) : null;
    let restantes = membresia.ingresos_totales - membresia.ingresos_usados;
    let yaIngresoHoy = ultimo === hoy;

    if (!yaIngresoHoy) {
      const fechaFinNueva = sumarDias(hoy, membresia.duracion_dias);
      const consumido = await membresiaRepository.consumirIngreso(membresia.id, { hoy, fechaFinNueva });
      if (consumido) {
        restantes -= 1;
        detalle = { ingresos_restantes: restantes, vence: vence || fechaFinNueva };
        const aviso = restantes === 0
          ? `Tiquetera: último ingreso utilizado (vence ${vence || fechaFinNueva})`
          : `Tiquetera: quedan ${restantes} ingresos (vence ${vence || fechaFinNueva})`;
        evaluacion = { permitido: true, motivo: vence ? aviso : `Primer ingreso de la tiquetera. ${aviso}` };
      } else {
        // Otra lectura simultánea se adelantó: si ya descontó el ingreso de hoy, este también entra
        const actual = await membresiaRepository.obtenerUltimaPorCliente(cliente.id);
        const ultimoActual = actual && actual.fecha_ultimo_ingreso ? String(actual.fecha_ultimo_ingreso).slice(0, 10) : null;
        if (ultimoActual === hoy) {
          yaIngresoHoy = true;
          restantes = actual.ingresos_totales - actual.ingresos_usados;
          membresia.fecha_fin = actual.fecha_fin;
        } else {
          evaluacion = { permitido: false, motivo: 'Tiquetera sin ingresos disponibles o vencida' };
        }
      }
    }

    if (yaIngresoHoy) {
      const fin = membresia.fecha_fin ? String(membresia.fecha_fin).slice(0, 10) : null;
      detalle = { ingresos_restantes: restantes, vence: fin };
      evaluacion = { permitido: true, motivo: `Tiquetera: ya ingresó hoy, no se descuenta otro ingreso (quedan ${restantes})` };
    }
  }

  await registroAccesoRepository.crear({
    cliente_id: cliente.id,
    resultado: evaluacion.permitido ? 'permitido' : 'denegado',
    motivo: origen === 'cedula' ? `Por cédula: ${evaluacion.motivo}` : evaluacion.motivo
  });

  return {
    cliente: datosCliente,
    permitido: evaluacion.permitido,
    motivo: evaluacion.motivo,
    ...detalle
  };
}

async function obtenerHistorialReciente() {
  return registroAccesoRepository.obtenerRecientes();
}

async function depurarHistorial() {
  return registroAccesoRepository.eliminarAnterioresA(RETENCION_HISTORIAL_MESES);
}

module.exports = {
  validarAcceso,
  validarPorCedula,
  obtenerHistorialReciente,
  depurarHistorial,
  RETENCION_HISTORIAL_MESES
};
