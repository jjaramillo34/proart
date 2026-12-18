import { ogContentType, ogSize, tarjeta, tonos } from "@/lib/og";
import { encuestas, mediana } from "@/resources/encuestas";

export const alt =
  "Encuesta PROART: lo que nos contaron 11 salones de belleza de Ambato";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  const n = encuestas.length;
  const datos: [string, string][] = [
    [
      `${mediana(encuestas.map((e) => e.rentableMeses))} meses`,
      "tardó la mitad en ser rentable",
    ],
    [
      `${encuestas.filter((e) => e.artesanal).length} de ${n}`,
      "tienen calificación artesanal",
    ],
    [
      `${encuestas.filter((e) => ["Otra sucursal", "Ampliar el local", "Franquicia", "Más servicios"].includes(e.plan)).length} de ${n}`,
      "planean crecer",
    ],
  ];
  return tarjeta(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        background: "#3D0F2B",
        padding: 72,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            fontFamily: "Figtree",
            fontWeight: 700,
            fontSize: 24,
            letterSpacing: 3,
            color: tonos.guaytambo,
            display: "flex",
          }}
        >
          ENCUESTA PROART · AMBATO
        </div>
        <div
          style={{
            fontFamily: "Caprasimo",
            fontSize: 96,
            lineHeight: 1.05,
            color: "#FFE3CC",
            marginTop: 20,
            display: "flex",
            flexWrap: "wrap",
          }}
        >
          Lo que nos contaron&nbsp;
          <span style={{ color: tonos.guaytambo }}>{n} salones</span>
        </div>
      </div>
      <div style={{ display: "flex", gap: 56 }}>
        {datos.map(([cifra, texto]) => (
          <div
            key={texto}
            style={{
              display: "flex",
              flexDirection: "column",
              borderTop: `3px solid ${tonos.guaytambo}`,
              paddingTop: 18,
              width: 320,
            }}
          >
            <div
              style={{
                fontFamily: "Caprasimo",
                fontSize: 56,
                color: tonos.guaytambo,
                display: "flex",
              }}
            >
              {cifra}
            </div>
            <div
              style={{
                fontFamily: "Figtree",
                fontWeight: 500,
                fontSize: 26,
                color: "#FFE3CC",
                marginTop: 6,
                display: "flex",
              }}
            >
              {texto}
            </div>
          </div>
        ))}
      </div>
    </div>,
  );
}
