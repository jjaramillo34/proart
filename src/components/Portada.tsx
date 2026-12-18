import { Media } from "@once-ui-system/core";
import type { Salon } from "@/resources/salones";
import { FrutaArte } from "./FrutaArte";

/** Foto de la entrada; mientras no exista, la fruta del salón. */
export function Portada({
  salon,
  foto,
  encuadre,
  aspectRatio = "4 / 3",
  priority,
  enlarge,
  sizes = "(max-width: 768px) 100vw, 600px",
}: {
  salon: Salon;
  foto?: string;
  encuadre?: string;
  aspectRatio?: string;
  priority?: boolean;
  enlarge?: boolean;
  sizes?: string;
}) {
  if (foto) {
    return (
      <Media
        src={foto}
        alt={`Entrada de ${salon.nombre}`}
        aspectRatio={aspectRatio}
        radius="l"
        priority={priority}
        enlarge={enlarge}
        sizes={sizes}
        style={{ "--encuadre": encuadre } as React.CSSProperties}
        className="foto"
      />
    );
  }
  return (
    <div className={`portada portada-${salon.fruta}`} style={{ aspectRatio }}>
      <FrutaArte fruta={salon.fruta} className="portadaFruta" />
    </div>
  );
}
