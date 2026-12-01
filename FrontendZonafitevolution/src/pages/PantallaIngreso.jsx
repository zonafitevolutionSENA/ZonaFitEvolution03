import { useEffect, useRef, useState } from "react";
import Campo from "../components/Campo";
import { validarCedula } from "../utils/validacionesCliente";
import "../PantallasGestion.css";

const API_URL = import.meta.env.VITE_API_URL;
// Tiempo que se muestra el resultado antes de volver a esperar la siguiente huella
const TIEMPO_RESULTADO_MS = 2000;
// El aviso de huella no reconocida trae la invitación a registrarla: se deja más tiempo para alcanzar a leerlo
const TIEMPO_NO_REGISTRADA_MS = 4000;
// Mientras el lector o el servidor no están disponibles (por ejemplo, al prender el portátil),
// la pantalla vuelve a intentar sola cada 5 s, sin que nadie oprima un botón
const ESPERA_RECONEXION_MS = 5000;
// Lecturas seguidas con «Huella no reconocida» antes de abrir el ingreso por cédula
const INTENTOS_PARA_CEDULA = 3;
// Si pasa este tiempo sin otro fallo, el contador vuelve a cero (probablemente es otro socio)
const VENTANA_INTENTOS_MS = 2 * 60 * 1000;
// Si el lector sigue sin conectarse este tiempo, se abre el ingreso por cédula como contingencia
const ESPERA_LECTOR_PARA_CEDULA_MS = 30000;
// El formulario de cédula se cierra solo si nadie escribe en este tiempo
const INACTIVIDAD_CEDULA_MS = 30000;
const INVITACION_HUELLA = "¿Aún no tienes tu huella registrada? Acércate a recepción y regístrala: tu ingreso será más rápido.";

// El token llega una vez en la URL (?pantalla=acceso&token=...), se guarda en el navegador
// y se quita de la barra de direcciones para que no quede a la vista
function tokenPantalla() {
  const parametros = new URLSearchParams(window.location.search);
  const desdeUrl = parametros.get("token");
  try {
    if (desdeUrl) {
      localStorage.setItem("zonafitTokenPantalla", desdeUrl);
      parametros.delete("token");
      window.history.replaceState(null, "", `?${parametros.toString()}`);
    }
    return localStorage.getItem("zonafitTokenPantalla") || "";
  } catch {
    return desdeUrl || "";
  }
}

async function consultarPantalla(ruta, opciones = {}) {
  const respuesta = await fetch(`${API_URL}/acceso-fisico/pantalla${ruta}`, {
    ...opciones,
    headers: { ...opciones.headers, "X-Pantalla-Token": tokenPantalla() },
  });
  const datos = await respuesta.json().catch(() => ({}));
  if (!respuesta.ok) {
    const error = new Error(datos.error || "No se pudo consultar el lector.");
    error.status = respuesta.status;
    throw error;
  }
  return datos;
}

function PantallaIngreso() {
  const [resultado, setResultado] = useState(null);
  const [error, setError] = useState("");
  const [conectando, setConectando] = useState(false);
  const [intento, setIntento] = useState(0);
  // Ingreso manual por cédula (lo digita la recepción): mientras está abierto, el sensor no lee
  const [modoCedula, setModoCedula] = useState(false);
  const [cedula, setCedula] = useState("");
  const [errorCedula, setErrorCedula] = useState("");
  const [enviandoCedula, setEnviandoCedula] = useState(false);
  const fallos = useRef({ cantidad: 0, ultimo: 0 });
  const conectandoDesde = useRef(null);

  useEffect(() => {
    if (modoCedula) return undefined;
    const controlador = new AbortController();
    let temporizador;

    async function leerSensor() {
      try {
        const datos = await consultarPantalla("/validar", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: "{}",
          signal: controlador.signal,
        });
        if (typeof datos.permitido !== "boolean") throw new Error("Respuesta inesperada al validar el acceso.");
        // La huella se leyó: se reinician los contadores de fallos y de lector desconectado
        fallos.current = { cantidad: 0, ultimo: 0 };
        conectandoDesde.current = null;
        setError("");
        setConectando(false);
        setResultado(datos);
        temporizador = setTimeout(() => {
          setResultado(null);
          leerSensor();
        }, TIEMPO_RESULTADO_MS);
      } catch (err) {
        if (err.name === "AbortError") return;
        // 503 = el agente del lector aún no se conecta; TypeError = sin conexión con el servidor
        if (err.status === 503 || err instanceof TypeError) {
          conectandoDesde.current ??= Date.now();
          setError("");
          if (Date.now() - conectandoDesde.current >= ESPERA_LECTOR_PARA_CEDULA_MS) {
            setConectando(false);
            setModoCedula(true);
            return;
          }
          setConectando(true);
          temporizador = setTimeout(leerSensor, ESPERA_RECONEXION_MS);
          return;
        }
        setConectando(false);
        conectandoDesde.current = null;
        if (err.status === 404 && err.message === "Huella no reconocida") {
          const ahora = Date.now();
          const previos = ahora - fallos.current.ultimo < VENTANA_INTENTOS_MS ? fallos.current.cantidad : 0;
          const cantidad = previos + 1;
          if (cantidad >= INTENTOS_PARA_CEDULA) {
            // La limpieza del efecto detiene la lectura del sensor mientras la recepción digita la cédula
            fallos.current = { cantidad: 0, ultimo: 0 };
            setModoCedula(true);
            return;
          }
          fallos.current = { cantidad, ultimo: ahora };
          setResultado({ permitido: false, noRegistrada: true, intento: cantidad });
          temporizador = setTimeout(() => {
            setResultado(null);
            leerSensor();
          }, TIEMPO_NO_REGISTRADA_MS);
        } else if (err.status === 408 || err.status === 409) {
          temporizador = setTimeout(leerSensor, 1000);
        } else {
          setError(err.message === "Failed to fetch" ? "No se pudo conectar con el servidor." : err.message);
        }
      }
    }

    // Cada lectura espera el dedo en el sensor; al terminar se muestra el resultado y se vuelve a leer
    leerSensor();
    return () => {
      controlador.abort();
      clearTimeout(temporizador);
    };
  }, [intento, modoCedula]);

  function cerrarModoCedula() {
    setResultado(null);
    setCedula("");
    setErrorCedula("");
    setModoCedula(false);
  }

  // El resultado del ingreso por cédula se muestra y luego la pantalla vuelve a esperar la huella
  // (más tiempo si trae la invitación a registrar la huella)
  useEffect(() => {
    if (!modoCedula || !resultado) return undefined;
    const tiempo = resultado.tiene_huella === false ? TIEMPO_NO_REGISTRADA_MS : TIEMPO_RESULTADO_MS;
    const temporizador = setTimeout(cerrarModoCedula, tiempo);
    return () => clearTimeout(temporizador);
  }, [modoCedula, resultado]);

  // Si nadie escribe la cédula, el formulario se cierra solo y vuelve al lector
  useEffect(() => {
    if (!modoCedula || resultado || enviandoCedula) return undefined;
    const temporizador = setTimeout(cerrarModoCedula, INACTIVIDAD_CEDULA_MS);
    return () => clearTimeout(temporizador);
  }, [modoCedula, resultado, cedula, enviandoCedula]);

  async function ingresarConCedula(evento) {
    evento.preventDefault();
    if (enviandoCedula) return;
    const mensaje = validarCedula(cedula);
    setErrorCedula(mensaje);
    if (mensaje) return;
    setEnviandoCedula(true);
    try {
      const datos = await consultarPantalla("/cedula", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cedula: cedula.trim() }),
      });
      if (typeof datos.permitido !== "boolean") throw new Error("Respuesta inesperada al validar el acceso.");
      setResultado(datos);
    } catch (err) {
      if (err.status === 404) setErrorCedula("No hay ningún cliente registrado con esa cédula.");
      else setErrorCedula(err instanceof TypeError ? "No se pudo conectar con el servidor." : err.message);
    } finally {
      setEnviandoCedula(false);
    }
  }

  return (
    <main className={`gestion-page acceso-resultado pantalla-ingreso ${resultado ? (resultado.permitido ? "acceso-permitido" : "acceso-denegado") : ""}`}>
      <div className="acceso-resultado-contenido" role="status" aria-live="polite">
        <p className="pantalla-ingreso-marca">ZONA FIT <span>EVOLUTION</span></p>
        {modoCedula && !resultado ? (
          <form onSubmit={ingresarConCedula} noValidate>
            <h1>Ingreso por cédula</h1>
            <p className="acceso-resultado-motivo">No se pudo validar la huella. Recepción: digita la cédula del socio.</p>
            <Campo
              id="cedula-ingreso"
              etiqueta="Cédula del socio"
              inputMode="numeric"
              autoComplete="off"
              maxLength={15}
              autoFocus
              value={cedula}
              error={errorCedula}
              onChange={(e) => {
                setCedula(e.target.value.replace(/\D/g, ""));
                setErrorCedula("");
              }}
            />
            <button type="submit" disabled={enviandoCedula}>{enviandoCedula ? "Validando…" : "Validar ingreso"}</button>
            <button className="acceso-resultado-volver" type="button" data-sin-bloqueo disabled={enviandoCedula} onClick={cerrarModoCedula}>Volver al lector</button>
          </form>
        ) : resultado?.noRegistrada ? (
          <>
            <span className="acceso-resultado-indicador" aria-hidden="true">×</span>
            <h1>Huella no reconocida</h1>
            <p className="acceso-resultado-motivo">Vuelve a colocar el dedo (intento {resultado.intento} de {INTENTOS_PARA_CEDULA})</p>
            <p className="acceso-resultado-detalle">{INVITACION_HUELLA}</p>
          </>
        ) : resultado ? (
          <>
            <span className="acceso-resultado-indicador" aria-hidden="true">{resultado.permitido ? "✓" : "×"}</span>
            <p className="acceso-resultado-etiqueta">{resultado.permitido ? "Bienvenido/a a Zona Fit" : "Control de acceso"}</p>
            <h1>{resultado.permitido ? "Acceso permitido" : "Acceso denegado"}</h1>
            {resultado.cliente?.nombre && <p className="acceso-resultado-cliente">Cliente: {resultado.cliente.nombre}</p>}
            <p className="acceso-resultado-motivo">{resultado.motivo}</p>
            {Number.isInteger(resultado.ingresos_restantes) && <p className="acceso-resultado-detalle">Ingresos restantes: {resultado.ingresos_restantes}</p>}
            {resultado.tiene_huella === false && <p className="acceso-resultado-detalle">{INVITACION_HUELLA}</p>}
          </>
        ) : conectando ? (
          <>
            <h1>Conectando con el lector…</h1>
            <p className="acceso-resultado-motivo">La pantalla se activará sola en unos segundos.</p>
          </>
        ) : (
          <>
            <h1>Tu entrenamiento empieza aquí</h1>
            <p className="acceso-resultado-motivo">Coloca tu dedo en el lector para ingresar</p>
          </>
        )}
      </div>
      {error && !modoCedula && <p className="mensaje-error" role="alert">{error}</p>}
      {error && !modoCedula && <button className="acceso-resultado-volver" type="button" onClick={() => { setError(""); setIntento((actual) => actual + 1); }}>Reintentar</button>}
    </main>
  );
}

export default PantallaIngreso;
