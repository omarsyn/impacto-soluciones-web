import { useState } from "react";

const SERVICIOS = [
  {
    id: "impermeabilizacion",
    numero: "01",
    destacada: true,
    etiqueta: "Especialidad de la casa",
    titulo: "Impermeabilización y Aislamiento Térmico",
    texto:
      "Protección contra filtraciones, humedad y exceso de calor en techos, muros y pisos para hogares, comercios e industria. Incluye sistemas tradicionales, prefabricados y recubrimientos térmicos para ahorro de energía.",
    boton: "Cotizar impermeabilización",
    alcance: [
      "Sistemas prefabricados de alta resistencia y membranas elastoméricas",
      "Recubrimientos reflectivos y aislamiento térmico para reducción de temperatura interior",
      "Atención especializada en naves industriales, comercios y residencias",
    ],
  },
  {
    id: "mantenimiento",
    numero: "02",
    destacada: false,
    titulo: "Mantenimiento y Remodelación",
    texto:
      "Conservación preventiva y correctiva, acondicionamiento de espacios y mejoras de eficiencia energética para alargar la vida útil de tus instalaciones y reducir gastos operativos.",
    boton: "Solicitar diagnóstico",
    alcance: [
      "Programas de mantenimiento preventivo y correctivo en inmuebles activos",
      "Readecuación arquitectónica y actualización de acabados interiores y exteriores",
      "Optimización energética para disminuir costos recurrentes de operación",
    ],
  },
  {
    id: "construccion",
    numero: "03",
    destacada: false,
    titulo: "Diseño y Construcción",
    texto:
      "Planeación y ejecución de proyectos desde cero: arquitectura, ingeniería estructural, obra civil, terracerías, acabados e instalaciones especiales.",
    boton: "Pedir cotización",
    alcance: [
      "Desarrollo de proyecto ejecutivo, arquitectura e ingeniería estructural",
      "Ejecución integral de terracerías, cimentación y obra civil",
      "Acabados de alta especificación e instalaciones especiales llave en mano",
    ],
  },
  {
    id: "infraestructura",
    numero: "04",
    destacada: false,
    titulo: "Infraestructura y Sistemas Especializados",
    texto:
      "Soluciones técnicas para operaciones continuas: aire acondicionado de precisión, respaldo eléctrico (UPS), sistemas contra incendio, seguridad e integración mecánica.",
    boton: "Contactar a un asesor",
    alcance: [
      "Climatización de precisión y respaldo eléctrico ininterrumpido (UPS)",
      "Redes contra incendio, detección temprana y sistemas de seguridad",
      "Integración electromecánica para continuidad operativa crítica",
    ],
  },
];

export default function App() {
  const [activoId, setActivoId] = useState("impermeabilizacion");
  const [modalServicio, setModalServicio] = useState(null);
  const [enviado, setEnviado] = useState(false);
  const [form, setForm] = useState({
    nombre: "",
    telefono: "",
    correo: "",
    detalles: "",
  });

  const servicioActivo =
    SERVICIOS.find((s) => s.id === activoId) || SERVICIOS[0];

  const abrirModal = (servicio) => {
    setModalServicio(servicio);
    setEnviado(false);
  };

  const cerrarModal = () => {
    setModalServicio(null);
  };

  const manejarEnvio = (e) => {
    e.preventDefault();
    setEnviado(true);
  };

  const seleccionarDesdeBarra = (id) => {
    setActivoId(id);
    const el = document.getElementById("servicios");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      {/* Navegación superior */}
      <header className="navbar">
        <div className="navbar-inner">
          <a href="#inicio" aria-label="Inicio Impacto Soluciones">
            <img
              src="/logo-impacto-largo.png"
              alt="Impacto Soluciones"
              className="brand-logo"
            />
          </a>

          <div className="nav-actions">
            <a href="#servicios" className="nav-link">
              Nuestros Servicios
            </a>
            <button
              type="button"
              className="btn-square btn-navy"
              onClick={() => abrirModal(SERVICIOS[0])}
            >
              Cotizar impermeabilización
            </button>
          </div>
        </div>
      </header>

      {/* Hero Editorial Asimétrico */}
      <main id="inicio">
        <section className="hero">
          <div className="hero-inner">
            <div>
              <div className="hero-brand-line">
                <img src="/logo-impacto-icono.png" alt="" />
                <span>Ingeniería · Protección · Construcción</span>
              </div>
              <h1>Soluciones integrales para proteger y construir tus espacios.</h1>
            </div>

            <div className="hero-right">
              <div className="hero-media">
                <img
                  src="/hero-impermeabilizacion.jpeg"
                  alt="Aplicación profesional de impermeabilizante — Impacto Soluciones"
                />
              </div>

              <p>
                Ejecutamos proyectos de impermeabilización, mantenimiento, obra
                civil e infraestructura especializada para hogares, comercios e
                industria.
              </p>
              <div className="hero-buttons">
                <button
                  type="button"
                  className="btn-square btn-coral"
                  onClick={() => abrirModal(SERVICIOS[0])}
                >
                  Cotizar impermeabilización
                </button>
                <a href="#servicios" className="btn-square btn-outline-navy">
                  Explorar áreas de servicio
                </a>
              </div>
            </div>
          </div>

          {/* Franja de navegación directa por área */}
          <div className="hero-strip">
            <div className="hero-strip-inner">
              {SERVICIOS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="strip-tab"
                  onClick={() => seleccionarDesdeBarra(item.id)}
                >
                  <span>{item.numero}</span>
                  <strong>{item.titulo}</strong>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* SECCIÓN: NUESTROS SERVICIOS (Índice Interactivo + Visor Técnico) */}
        <section id="servicios" className="services-section">
          <div className="services-intro">
            <h2>Nuestros Servicios</h2>
            <p>
              Soluciones integrales para proteger, mantener y construir tus
              espacios.
            </p>
          </div>

          <div className="services-workspace">
            {/* Columna izquierda: Capítulos desplegables sin tarjetas */}
            <div className="services-index">
              {SERVICIOS.map((item) => {
                const esActivo = item.id === activoId;
                return (
                  <div
                    key={item.id}
                    className={`index-row ${esActivo ? "active" : ""}`}
                    onClick={() => setActivoId(item.id)}
                  >
                    <div className="index-row-header">
                      <div className="index-title-group">
                        <span className="index-number">{item.numero}</span>
                        <div>
                          {item.etiqueta && (
                            <span className="specialty-marker">
                              {item.etiqueta}
                            </span>
                          )}
                          <h3>{item.titulo}</h3>
                        </div>
                      </div>
                      <span className="index-indicator">
                        {esActivo ? "—" : "+"}
                      </span>
                    </div>

                    {esActivo && (
                      <div
                        className="index-body"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <p>{item.texto}</p>
                        <button
                          type="button"
                          className={`btn-square ${
                            item.destacada ? "btn-coral" : "btn-navy"
                          }`}
                          onClick={() => abrirModal(item)}
                        >
                          {item.boton}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Columna derecha: Ficha técnica dinámica con colores de marca */}
            <aside className="service-showcase">
              <div
                className={`showcase-panel ${
                  servicioActivo.destacada ? "is-coral-accent" : ""
                }`}
              >
                <div className="showcase-top">
                  <div className="showcase-code">
                    <span>Área {servicioActivo.numero} / 04</span>
                    <span>
                      {servicioActivo.etiqueta || "Ingeniería Aplicada"}
                    </span>
                  </div>

                  <div className="brand-bars-graphic" aria-hidden="true">
                    <div className="bar-s-left" />
                    <div className="bar-s-mid" />
                    <div className="bar-s-right" />
                  </div>

                  <h4>{servicioActivo.titulo}</h4>

                  <ul className="showcase-list">
                    {servicioActivo.alcance.map((punto) => (
                      <li key={punto}>{punto}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <button
                    type="button"
                    className="btn-square btn-coral"
                    style={{ width: "100%" }}
                    onClick={() => abrirModal(servicioActivo)}
                  >
                    {servicioActivo.boton}
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>

      {/* Pie de página */}
      <footer className="footer">
        <div className="footer-inner">
          <img
            src="/logo-impacto-largo.png"
            alt="Impacto Soluciones"
            style={{ height: "30px", width: "auto" }}
          />
          <span>
            © {new Date().getFullYear()} Impacto Soluciones. Todos los derechos
            reservados.
          </span>
        </div>
      </footer>

      {/* Modal de contacto */}
      {modalServicio && (
        <div className="modal-backdrop" onClick={cerrarModal}>
          <div className="modal-window" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="specialty-marker">
                  {modalServicio.etiqueta || "Solicitud de servicio"}
                </span>
                <h4>{modalServicio.titulo}</h4>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={cerrarModal}
                aria-label="Cerrar"
              >
                ×
              </button>
            </div>

            {enviado ? (
              <div>
                <p
                  style={{
                    color: "var(--muted)",
                    lineHeight: 1.65,
                    marginBottom: "1.75rem",
                  }}
                >
                  Hemos recibido tu solicitud para{" "}
                  <strong style={{ color: "var(--ink)" }}>
                    {modalServicio.titulo}
                  </strong>
                  . Un asesor técnico de Impacto Soluciones te contactará a la
                  brevedad.
                </p>
                <button
                  type="button"
                  className="btn-square btn-navy"
                  style={{ width: "100%" }}
                  onClick={cerrarModal}
                >
                  Cerrar
                </button>
              </div>
            ) : (
              <form onSubmit={manejarEnvio}>
                <div className="form-field">
                  <label>Nombre completo o empresa</label>
                  <input
                    type="text"
                    required
                    value={form.nombre}
                    onChange={(e) =>
                      setForm({ ...form, nombre: e.target.value })
                    }
                  />
                </div>
                <div className="form-field">
                  <label>Teléfono / WhatsApp</label>
                  <input
                    type="tel"
                    required
                    value={form.telefono}
                    onChange={(e) =>
                      setForm({ ...form, telefono: e.target.value })
                    }
                  />
                </div>
                <div className="form-field">
                  <label>Correo electrónico</label>
                  <input
                    type="email"
                    required
                    value={form.correo}
                    onChange={(e) =>
                      setForm({ ...form, correo: e.target.value })
                    }
                  />
                </div>
                <div className="form-field">
                  <label>Detalles del espacio o requerimiento</label>
                  <textarea
                    rows="3"
                    value={form.detalles}
                    onChange={(e) =>
                      setForm({ ...form, detalles: e.target.value })
                    }
                  />
                </div>
                <button
                  type="submit"
                  className="btn-square btn-coral"
                  style={{ width: "100%", marginTop: "0.5rem" }}
                >
                  {modalServicio.boton}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}