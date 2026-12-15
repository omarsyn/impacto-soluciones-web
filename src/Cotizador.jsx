import { useEffect, useState } from "react";

const API = (import.meta.env.VITE_BACKEND_URL || "").replace(/\/$/, "");
// Valores de respaldo; el precio vigente se pide al servidor.
const PRECIO_INICIAL = 168;
const GARANTIA_INICIAL = 5;
const EJEMPLOS = [50, 100, 150, 200];

const pesos = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" });

export default function Cotizador({ onSolicitar }) {
  const [metros, setMetros] = useState("");
  const [precio, setPrecio] = useState(PRECIO_INICIAL);
  const [garantia, setGarantia] = useState(GARANTIA_INICIAL);

  useEffect(() => {
    if (!API) return;
    fetch(`${API}/api/ajustes`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d && Number(d.precio_m2) > 0) {
          setPrecio(Number(d.precio_m2));
          setGarantia(Number(d.garantia_anos));
        }
      })
      .catch(() => {});
  }, []);

  const m2 = Number(metros) > 0 ? Number(metros) : 0;
  const total = m2 * precio;

  return (
    <section id="cotizador" className="quote-section">
      <div>
        <h2>Cotiza tu impermeabilización</h2>
        <p>
          {pesos.format(precio)} por m², con garantía de {garantia} años.
        </p>

        <table className="quote-table">
          <thead>
            <tr>
              <th>Superficie</th>
              <th>Costo estimado</th>
            </tr>
          </thead>
          <tbody>
            {EJEMPLOS.map((n) => (
              <tr key={n}>
                <td>{n} m²</td>
                <td>{pesos.format(n * precio)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="quote-box">
        <div className="form-field">
          <label htmlFor="metros">Metros cuadrados (m²)</label>
          <input
            id="metros"
            type="number"
            min="0"
            step="any"
            inputMode="decimal"
            placeholder="Ej. 80"
            value={metros}
            onChange={(e) => setMetros(e.target.value)}
          />
        </div>

        <div className="quote-total" aria-live="polite">
          <span>Total estimado</span>
          <strong>{pesos.format(total)}</strong>
        </div>

        <button
          type="button"
          className="btn-square btn-coral"
          disabled={!m2}
          onClick={() => onSolicitar(String(m2))}
        >
          Solicitar esta cotización
        </button>
      </div>
    </section>
  );
}
