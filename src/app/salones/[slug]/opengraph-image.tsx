import { FrutaArte } from "@/components/FrutaArte";
import {
  fotoSrc,
  ogContentType,
  ogSize,
  rojo,
  tarjeta,
  tinta,
  tonos,
} from "@/lib/og";
import { notFound } from "next/navigation";
import { getFotos } from "@/lib/fotos";
import { getSalon } from "@/lib/salones";
import { salones } from "@/resources/salones";

export const alt =
  "Ficha del salón en Salones de Ambato: nombre, dirección y foto de la entrada";
export const size = ogSize;
export const contentType = ogContentType;
export const generateStaticParams = () => salones.map(({ slug }) => ({ slug }));

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const salon = getSalon((await params).slug);
  if (!salon) notFound();
  const foto = await fotoSrc(getFotos(salon.slug)[0]);
  const tono = tonos[salon.fruta];
  return tarjeta(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        background: tono,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: 640,
          padding: "64px 56px 64px 72px",
        }}
      >
        {/* Sin foto, la fruta grande ya ocupa la derecha. */}
        {foto ? (
          <FrutaArte fruta={salon.fruta} width={110} height={123} />
        ) : (
          <div style={{ display: "flex", height: 123 }} />
        )}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontFamily: "Figtree",
              fontWeight: 700,
              fontSize: 22,
              letterSpacing: 3,
              color: rojo,
              display: "flex",
            }}
          >
            {`${salon.descripcion ?? "Salón de belleza"} · ${salon.barrio ?? "Ficoa"}`.toUpperCase()}
          </div>
          <div
            style={{
              fontFamily: "Caprasimo",
              fontSize: salon.nombre.length > 10 ? 88 : 108,
              lineHeight: 1,
              color: tinta,
              marginTop: 16,
              display: "flex",
            }}
          >
            {salon.nombre}
          </div>
          <div
            style={{
              fontFamily: "Figtree",
              fontWeight: 500,
              fontSize: salon.calle.length > 26 ? 24 : 28,
              color: tinta,
              marginTop: 22,
              display: "flex",
            }}
          >
            {`${salon.calle}, Ambato`}
          </div>
        </div>
        <div
          style={{
            fontFamily: "Figtree",
            fontWeight: 700,
            fontSize: 22,
            color: tinta,
            opacity: 0.7,
            display: "flex",
          }}
        >
          Salones de Ambato
        </div>
      </div>
      <div
        style={{
          display: "flex",
          position: "relative",
          flex: 1,
          padding: "40px 40px 40px 0",
        }}
      >
        {foto ? (
          <img
            src={foto}
            alt=""
            width={520}
            height={550}
            style={{
              width: 520,
              height: 550,
              objectFit: "cover",
              objectPosition: salon.encuadre ?? "50% 50%",
              borderRadius: 28,
            }}
          />
        ) : (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 520,
              height: 550,
              borderRadius: 28,
              background: "rgba(255,255,255,0.45)",
            }}
          >
            <div style={{ display: "flex" }}>
              <FrutaArte fruta={salon.fruta} width={300} height={335} />
            </div>
          </div>
        )}
        {foto && salon.foto?.credito && (
          <div
            style={{
              position: "absolute",
              right: 58,
              bottom: 56,
              display: "flex",
              padding: "4px 12px",
              borderRadius: 999,
              background: "rgba(255,255,255,0.85)",
              fontFamily: "Figtree",
              fontWeight: 500,
              fontSize: 18,
              color: tinta,
            }}
          >
            {salon.foto.credito}
          </div>
        )}
      </div>
    </div>,
  );
}
