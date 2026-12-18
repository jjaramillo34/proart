import Link from "next/link";
import { salones } from "@/resources/salones";
import { FrutaArte } from "./FrutaArte";

/** La rama del inicio: cada salón es una fruta con su etiqueta. */
export function Rama() {
  return (
    <nav className="rama" aria-label="Salones">
      <svg
        className="ramaMadera"
        viewBox="0 0 1200 90"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M-10 34C150 4 300 62 480 40s330-34 480-8 190 16 260-6v22c-90 26-160 24-270 8-160-22-300-10-470 8S160 46-10 66Z"
          fill="#5B3A29"
        />
      </svg>
      <ul
        className="ramaFrutas"
        style={{ "--columnas": salones.length } as React.CSSProperties}
      >
        {salones.map((s) => (
          <li key={s.slug} className="ramaItem">
            <Link href={`/salones/${s.slug}`} className="ramaLink">
              <span className="ramaHilo" />
              <FrutaArte fruta={s.fruta} className="ramaFruta" />
              <span className="ramaEtiqueta">
                <strong>{s.nombre}</strong>
                <span>{s.calle.split(",")[0]}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
