import { useEffect, useState } from "react";
import Cotizador from "./Cotizador.jsx";
import FormularioCotizacion from "./FormularioCotizacion.jsx";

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

// Contacto directo. Para cambiar el número, edita estas dos líneas.
const WHATSAPP_NUMERO = "524423538554";
const TELEFONO_VISIBLE = "442 353 8554";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(
  "Hola, me gustaría solicitar información sobre sus servicios.",
)}`;

const IconoWhatsApp = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
    <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.25-1.5A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 1 1-4.2 15.04l-.3-.18-3.1.89.9-3.02-.2-.31A8.1 8.1 0 0 1 12.04 3.8Zm-3.2 4.1c-.2 0-.5.07-.76.35-.26.28-1 1-1 2.4s1.03 2.8 1.17 3c.15.2 2 3.2 4.95 4.35 2.45.97 2.95.78 3.47.73.53-.05 1.7-.7 1.94-1.37.24-.68.24-1.26.17-1.38-.07-.12-.27-.2-.56-.34-.3-.15-1.7-.84-1.97-.94-.26-.1-.46-.15-.65.15-.2.3-.75.94-.92 1.13-.17.2-.34.22-.63.07-.3-.15-1.25-.46-2.37-1.46-.88-.78-1.47-1.75-1.64-2.04-.17-.3-.02-.46.13-.6.13-.14.3-.35.44-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.65-1.6-.9-2.18-.23-.56-.47-.48-.65-.49Z" />
  </svg>
);

export default function App() {
  const [activoId, setActivoId] = useState("impermeabilizacion");
  const [modalServicio, setModalServicio] = useState(null);
  const [metros, setMetros] = useState("");

  const servicioActivo =
    SERVICIOS.find((s) => s.id === activoId) || SERVICIOS[0];

  const abrirModal = (servicio, m2 = "") => {
    setMetros(m2);
    setModalServicio(servicio);
  };

  const cerrarModal = () => setModalServicio(null);

  useEffect(() => {
    const alPresionar = (e) => e.key === "Escape" && setModalServicio(null);
    window.addEventListener("keydown", alPresionar);
    return () => window.removeEventListener("keydown", alPresionar);
  }, []);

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
            {import.meta.env.VITE_BACKEND_URL && (
              <a
                className="admin-link"
                href={`${import.meta.env.VITE_BACKEND_URL.replace(/\/$/, "")}/admin`}
                aria-label="Acceso de administrador"
                title="Acceso de administrador"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
                </svg>
              </a>
            )}
            <a
              href={WHATSAPP_URL}
              className="nav-phone"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Escribir por WhatsApp al ${TELEFONO_VISIBLE}`}
            >
              <IconoWhatsApp />
              <span>{TELEFONO_VISIBLE}</span>
            </a>
            <a href="#cotizador" className="nav-link">
              Cotizador
            </a>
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

        <Cotizador onSolicitar={(m2) => abrirModal(SERVICIOS[0], m2)} />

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
                    tabIndex={0}
                    onKeyDown={(e) => e.key === "Enter" && setActivoId(item.id)}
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
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="footer-phone">
            WhatsApp: {TELEFONO_VISIBLE}
          </a>
        </div>
      </footer>

      <a
        href={WHATSAPP_URL}
        className="whatsapp-flotante"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir por WhatsApp"
      >
        <IconoWhatsApp />
        <span>WhatsApp</span>
      </a>

      {/* Modal de contacto */}
      {modalServicio && (
        <div className="modal-backdrop">
          <div className="modal-window" role="dialog" aria-modal="true">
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

            <FormularioCotizacion
              servicio={modalServicio}
              metros={metros}
              onCerrar={cerrarModal}
            />
          </div>
        </div>
      )}
    </div>
  );
}