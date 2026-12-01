const accesoFisicoService = require('../services/accesoFisico.service');

let lecturaPantallaEnCurso = false;

// Lo que ve la pantalla de ingreso: solo el nombre del socio, nunca la cédula
function respuestaPantalla(resultado) {
  return {
    cliente: resultado.cliente ? { nombre: resultado.cliente.nombre } : null,
    permitido: resultado.permitido,
    motivo: resultado.motivo,
    ingresos_restantes: resultado.ingresos_restantes,
    vence: resultado.vence
  };
}

async function validarPantalla(req, res, next) {
  if (lecturaPantallaEnCurso) return res.status(409).json({ error: 'El lector está ocupado' });
  lecturaPantallaEnCurso = true;
  const controlador = new AbortController();
  const cancelar = () => controlador.abort();
  res.on('close', cancelar);
  try {
    const resultado = await accesoFisicoService.validarAcceso({ signal: controlador.signal });
    res.json(respuestaPantalla(resultado));
  } catch (error) {
    next(error);
  } finally {
    res.off('close', cancelar);
    lecturaPantallaEnCurso = false;
  }
}

// Ingreso manual por cédula desde la pantalla de ingreso (la digita la recepción).
// `tiene_huella` permite invitar al socio a registrar su huella.
async function validarPantallaCedula(req, res, next) {
  try {
    const resultado = await accesoFisicoService.validarPorCedula(req.body?.cedula);
    res.json({ ...respuestaPantalla(resultado), tiene_huella: Boolean(resultado.cliente?.tiene_huella) });
  } catch (error) {
    next(error);
  }
}

async function validar(req, res, next) {
  try {
    const resultado = await accesoFisicoService.validarAcceso();
    res.status(200).json(resultado);
  } catch (error) {
    next(error);
  }
}

async function historial(req, res, next) {
  try {
    const registros = await accesoFisicoService.obtenerHistorialReciente();
    res.status(200).json(registros);
  } catch (error) {
    next(error);
  }
}

module.exports = { validar, historial, validarPantalla, validarPantallaCedula };
