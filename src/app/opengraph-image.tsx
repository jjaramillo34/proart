import { FrutaArte } from "@/components/FrutaArte";
import { ogContentType, ogSize, rojo, tarjeta, tinta, tonos } from "@/lib/og";
import { salones } from "@/resources/salones";

export const alt =
  "Salones de Ambato: los salones de belleza de Ficoa colgados de una rama, cada uno con su fruta";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  // Las frutas caben entre x=630 y x=1190, sea cual sea el número de salones.
  const paso = Math.min(108, 460 / Math.max(1, salones.length - 1));
  // Con muchas frutas, cada una se achica para no taparse.
  const ancho = Math.round(Math.min(96, paso * 1.35));
  return tarjeta(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        background: tonos.guaytambo,
        position: "relative",
      }}
    >
      {/* Rama con una fruta por salón */}
      <div
        style={{
          position: "absolute",
          top: 46,
          left: 600,
          width: 640,
          height: 14,
          borderRadius: 7,
          background: "#5B3A29",
          display: "flex",
        }}
      />
      {salones.map((s, i) => (
        <div
          key={s.slug}
          style={{
            position: "absolute",
            top: 58,
            left: 630 + i * paso,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: 4,
              height: 40 + (i % 2) * 60,
              background: "#5B3A29",
              display: "flex",
            }}
          />
          <div style={{ display: "flex", marginTop: -26 }}>
            <FrutaArte
              fruta={s.fruta}
              width={ancho}
              height={Math.round(ancho * 1.12)}
            />
          </div>
        </div>
      ))}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "0 72px 72px",
          width: "100%",
        }}
      >
        <div
          style={{
            fontFamily: "Figtree",
            fontWeight: 700,
            fontSize: 24,
            letterSpacing: 3,
            color: rojo,
            display: "flex",
          }}
        >
          AMBATO · ECUADOR
        </div>
        <div
          style={{
            fontFamily: "Caprasimo",
            fontSize: 112,
            lineHeight: 1,
            color: tinta,
            marginTop: 18,
            display: "flex",
          }}
        >
          Salones de Ambato
        </div>
        <div
          style={{
            fontFamily: "Figtree",
            fontWeight: 500,
            fontSize: 32,
            color: tinta,
            marginTop: 26,
            display: "flex",
          }}
        >
          {/* Espacio sin corte dentro de cada nombre, para no partir "Studio Gaby". */}
          {salones.map((s) => s.nombre.replaceAll(" ", "\u00a0")).join(" · ")}
        </div>
      </div>
    </div>,
  );
}
