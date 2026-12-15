import { useState } from "react";

const API = (import.meta.env.VITE_BACKEND_URL || "").replace(/\/$/, "");

const CANALES = [["whatsapp", "WhatsApp"], ["llamada", "Llamada"], ["correo", "Correo"]];
const TIPOS = [["casa", "Casa"], ["local", "Local"], ["edificio", "Edificio"], ["nave_industrial", "Nave industrial"]];
const SUPERFICIES = [["losa_concreto", "Losa de concreto"], ["lamina", "Lámina"], ["techo_verde", "Techo verde"], ["muro", "Muro"], ["otro", "Otro"]];
const PROBLEMAS = [["filtracion", "Filtración activa"], ["humedad", "Humedad"], ["calor", "Calor / aislamiento"], ["preventivo", "Mantenimiento preventivo"], ["otro", "Otro"]];

const VACIO = {
  nombre: "", telefono: "", correo: "", canal_preferido: "whatsapp", superficie: "", problema: "",
  m2: "", colonia: "", codigo_postal: "", tipo_propiedad: "", antiguedad: "", detalles: "",
  sitio_web: "", acepta_aviso: false, acepta_otros: false,
};

function origen() {
  const utm = new URLSearchParams(window.location.search).get("utm_source");
  if (utm) return utm.slice(0, 60);
  if (!document.referrer) return "formulario";
  const host = new URL(document.referrer).hostname;
  if (host === window.location.hostname) return "formulario";
  return /google\.|bing\./.test(host) ? "organica" : host.slice(0, 60);
}

export default function FormularioCotizacion({ servicio, metros, onCerrar }) {
  const completo = servicio.id === "impermeabilizacion";
  const [form, setForm] = useState({ ...VACIO, m2: completo ? metros : "" });
  const [estado, setEstado] = useState("editando");
  const [error, setError] = useState("");

  const campo = (nombre) => ({
    id: nombre,
    name: nombre,
    value: form[nombre],
    onChange: (e) => setForm((f) => ({ ...f, [nombre]: e.target.value })),
  });
  const casilla = (nombre) => ({
    type: "checkbox",
    checked: form[nombre],
    onChange: (e) => setForm((f) => ({ ...f, [nombre]: e.target.checked })),
  });

  const enviar = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.telefono && !form.correo) return setError("Déjanos tu WhatsApp o tu correo.");
    if (completo) {
      if (!form.superficie && !form.problema) return setError("Elige el tipo de superficie o el problema.");
      if (!form.m2 && !form.colonia && !form.codigo_postal) return setError("Indica los m², la colonia o el código postal.");
    } else if (!form.detalles.trim()) {
      return setError("Cuéntanos brevemente qué necesitas.");
    }

    setEstado("enviando");
    try {
      if (!API) throw new Error("Falta configurar VITE_BACKEND_URL");
      const res = await fetch(`${API}/api/cotizaciones`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...form, linea_negocio: servicio.id, fuente: origen() }),
      });
      if (res.ok) return setEstado("enviado");
      const datos = await res.json().catch(() => ({}));
      if (res.status === 422 && datos.message) setError(datos.message);
      else if (res.status === 429) setError("Demasiados intentos. Espera un minuto.");
      else throw new Error(`Error ${res.status}`);
    } catch (err) {
      console.error(err);
      setError("No pudimos enviar tu solicitud. Intenta de nuevo en unos minutos.");
    }
    setEstado("editando");
  };

  if (estado === "enviado") {
    return (
      <div role="status">
        <p className="form-note">
          Hemos recibido tu solicitud para <strong>{servicio.titulo}</strong>. Un asesor técnico te contactará a la brevedad.
        </p>
        <button type="button" className="btn-square btn-navy form-submit" onClick={onCerrar}>Cerrar</button>
      </div>
    );
  }

  const lista = (nombre, etiqueta, opciones) => (
    <div className="form-field">
      <label htmlFor={nombre}>{etiqueta}</label>
      <select {...campo(nombre)}>
        <option value="">Selecciona</option>
        {opciones.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
      </select>
    </div>
  );
  const texto = (nombre, etiqueta, extra = {}) => (
    <div className="form-field">
      <label htmlFor={nombre}>{etiqueta}</label>
      <input type="text" {...campo(nombre)} {...extra} />
    </div>
  );

  return (
    <form onSubmit={enviar}>
      {texto("nombre", "Nombre completo o empresa", { required: true, maxLength: 150 })}
      {texto("telefono", "WhatsApp / teléfono", { type: "tel", maxLength: 20 })}
      {texto("correo", "Correo electrónico (si no dejas teléfono)", { type: "email", maxLength: 150 })}
      {completo ? (
        <>
          {lista("superficie", "Tipo de superficie", SUPERFICIES)}
          {lista("problema", "Problema actual", PROBLEMAS)}
          {texto("m2", "Metros cuadrados aproximados", { type: "number", min: 1, step: "any" })}
          {texto("colonia", "Colonia", { maxLength: 120 })}
          {texto("codigo_postal", "Código postal", { inputMode: "numeric", pattern: "[0-9]{5}", maxLength: 5 })}

          <details className="form-more">
            <summary>Más detalles (opcional)</summary>
            {lista("tipo_propiedad", "Tipo de propiedad", TIPOS)}
            {lista("canal_preferido", "¿Cómo prefieres que te contactemos?", CANALES)}
            {texto("antiguedad", "Antigüedad del inmueble o del problema", { maxLength: 60 })}
            <div className="form-field">
              <label htmlFor="detalles">Detalles del requerimiento</label>
              <textarea rows="3" maxLength={2000} {...campo("detalles")} />
            </div>
          </details>
        </>
      ) : (
        <>
          {lista("canal_preferido", "¿Cómo prefieres que te contactemos?", CANALES)}
          {texto("colonia", "Ciudad o colonia (opcional)", { maxLength: 120 })}
          <div className="form-field">
            <label htmlFor="detalles">¿Qué necesitas?</label>
            <textarea rows="4" required maxLength={2000} placeholder="Cuéntanos brevemente tu proyecto o requerimiento" {...campo("detalles")} />
          </div>
        </>
      )}

      <input className="form-trap" tabIndex={-1} autoComplete="off" aria-hidden="true" {...campo("sitio_web")} />

      <label className="form-check">
        <input {...casilla("acepta_aviso")} required />
        <span>He leído el <a href="/aviso-privacidad.html" target="_blank" rel="noreferrer">aviso de privacidad</a> y acepto que me contacten.</span>
      </label>
      <label className="form-check">
        <input {...casilla("acepta_otros")} />
        <span>Quiero recibir promociones de otros servicios o negocios (opcional).</span>
      </label>

      {error && <p className="form-error" role="alert">{error}</p>}

      <button type="submit" className="btn-square btn-coral form-submit" disabled={estado === "enviando"}>
        {estado === "enviando" ? "Enviando…" : servicio.boton}
      </button>
    </form>
  );
}
