import {
  Button,
  Card,
  Column,
  Feedback,
  Grid,
  Heading,
  Row,
  SmartLink,
  Text,
} from "@once-ui-system/core";
import type { Metadata } from "next";
import { compartir } from "@/lib/compartir";
import { notFound } from "next/navigation";
import { FrutaArte } from "@/components/FrutaArte";
import { Mapa } from "@/components/Mapa";
import { Portada } from "@/components/Portada";
import { getFotos } from "@/lib/fotos";
import {
  aPie,
  comoLlegar,
  enGoogleMaps,
  getSalon,
  metros,
  siguiente,
  vecinos,
} from "@/lib/salones";
import { encuestaDe } from "@/resources/encuestas";
import { salones } from "@/resources/salones";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => salones.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const salon = getSalon((await params).slug);
  if (!salon) return {};
  const tipo = salon.descripcion ?? "Salón de belleza";
  const descripcion = `${tipo} en ${salon.calle}, ${salon.barrio ?? "Ficoa"}, Ambato. Ubicación, fotos y cómo llegar.`;
  return {
    title: salon.nombre,
    description: descripcion,
    ...compartir(
      `${salon.nombre} · Salones de Ambato`,
      descripcion,
      `/salones/${salon.slug}`,
    ),
  };
}

export default async function SalonPage({ params }: Props) {
  const salon = getSalon((await params).slug);
  if (!salon) notFound();
  const [portada, ...galeria] = getFotos(salon.slug);
  const cerca = vecinos(salon);
  const otro = siguiente(salon);
  const aLaVuelta = cerca.filter((v) => v.metros < 200).length;
  const encuesta = encuestaDe(salon.slug);

  return (
    <Column as="main" fillWidth horizontal="center" gap="104">
      {/* Cabecera en el color de su fruta, con la fruta colgando del borde */}
      <Column
        fillWidth
        horizontal="center"
        className={`ficha tono-${salon.fruta}`}
      >
        <FrutaArte fruta={salon.fruta} className="fichaFruta" />
        <Grid
          maxWidth="l"
          columns="2"
          gap="56"
          paddingX="24"
          paddingTop="32"
          paddingBottom="56"
          m={{ gap: "32" }}
          s={{ columns: 1 }}
        >
          <Column
            gap="32"
            paddingTop="24"
            paddingBottom="24"
            style={{ alignSelf: "center" }}
          >
            <SmartLink
              href="/#salones"
              prefixIcon="arrowLeft"
              className="tinta"
            >
              Todos los salones
            </SmartLink>
            <Column gap="16">
              <Text textVariant="label-default-m" className="tinta fichaTipo">
                {salon.descripcion ?? "Salón de belleza"} ·{" "}
                {salon.barrio ?? "Ficoa"}
              </Text>
              <h1 className="fichaNombre">{salon.nombre}</h1>
              <Row gap="8" vertical="center">
                <span className="tinta">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z M12 12.2a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2Z"
                    />
                  </svg>
                </span>
                <Text textVariant="body-default-l" className="tinta">
                  {salon.calle}, Ambato
                </Text>
              </Row>
            </Column>
            <Row gap="12" wrap>
              <Button size="l" href={comoLlegar(salon)} prefixIcon="mapPin">
                Cómo llegar
              </Button>
              {salon.whatsapp && (
                <Button
                  size="l"
                  variant="secondary"
                  href={`https://wa.me/${salon.whatsapp}`}
                  prefixIcon="chat"
                >
                  WhatsApp
                </Button>
              )}
              {salon.telefono && (
                <Button
                  size="l"
                  variant="secondary"
                  href={`tel:${salon.telefono.replace(/\s/g, "")}`}
                  prefixIcon="phone"
                >
                  Llamar
                </Button>
              )}
              {salon.instagram && (
                <Button
                  size="l"
                  variant="secondary"
                  href={`https://instagram.com/${salon.instagram}`}
                >
                  Instagram
                </Button>
              )}
            </Row>
            {cerca[0] && (
              <Row gap="32" className="fichaDatos" wrap>
                <Column gap="4">
                  <span className="fichaDato">{metros(cerca[0].metros)}</span>
                  <Text textVariant="body-default-s" className="tinta">
                    hasta {cerca[0].salon.nombre}
                  </Text>
                </Column>
                {aLaVuelta > 0 && (
                  <Column gap="4">
                    <span className="fichaDato">{aLaVuelta}</span>
                    <Text textVariant="body-default-s" className="tinta">
                      {aLaVuelta === 1 ? "salón" : "salones"} a menos de 200 m
                    </Text>
                  </Column>
                )}
                {encuesta && (
                  <Column gap="4">
                    <span className="fichaDato">
                      {encuesta.anos < 1
                        ? `${Math.round(encuesta.anos * 12)} meses`
                        : `${encuesta.anos} ${encuesta.anos === 1 ? "año" : "años"}`}
                    </span>
                    <Text textVariant="body-default-s" className="tinta">
                      {encuesta.anosEtiqueta ?? "abierto"}
                    </Text>
                  </Column>
                )}
                {salon.valoracion && (
                  <Column gap="4">
                    <span className="fichaDato">
                      {salon.valoracion.nota.toFixed(1)} ★
                    </span>
                    <Text textVariant="body-default-s" className="tinta">
                      {salon.valoracion.resenas} reseñas en Google
                    </Text>
                  </Column>
                )}
                {salon.horario && (
                  <Column gap="4">
                    <span className="fichaDato">{salon.horario.horas}</span>
                    <Text textVariant="body-default-s" className="tinta">
                      {salon.horario.dias}
                    </Text>
                  </Column>
                )}
              </Row>
            )}
          </Column>
          <Column className="fichaFoto">
            <Portada
              salon={salon}
              foto={portada}
              encuadre={salon.encuadre}
              aspectRatio="4 / 5"
              sizes="(max-width: 768px) 100vw, 600px"
              priority
              enlarge
            />
          </Column>
        </Grid>
      </Column>

      {salon.servicios && (
        <Grid
          maxWidth="l"
          paddingX="24"
          columns="3"
          gap="56"
          m={{ columns: 1, gap: "24" }}
        >
          <Column gap="24">
            <Heading as="h2" textVariant="display-strong-s">
              Servicios
            </Heading>
            {salon.porConfirmar && (
              <Feedback
                tone="warning"
                title="Por confirmar"
                description="Datos tomados de un directorio de internet. Llama antes de ir."
              />
            )}
          </Column>
          <Grid
            as="ul"
            columns="2"
            margin="0"
            padding="0"
            gap="0"
            style={{
              gridColumn: "span 2",
              columnGap: "var(--static-space-40)",
            }}
            m={{ style: { gridColumn: "auto" } }}
            s={{ columns: 1 }}
          >
            {salon.servicios.map((s) => (
              <Row
                as="li"
                key={s}
                paddingY="20"
                borderBottom
                vertical="center"
                gap="12"
              >
                <Text textVariant="body-default-xl">{s}</Text>
              </Row>
            ))}
          </Grid>
        </Grid>
      )}

      {galeria.length > 0 && (
        <Grid
          maxWidth="l"
          paddingX="24"
          columns="3"
          gap="16"
          m={{ columns: 2 }}
          s={{ columns: 1 }}
        >
          {galeria.map((foto) => (
            <Portada key={foto} salon={salon} foto={foto} enlarge />
          ))}
        </Grid>
      )}

      {encuesta && (
        <Grid
          maxWidth="l"
          paddingX="24"
          columns="3"
          gap="56"
          m={{ columns: 1, gap: "32" }}
        >
          <Column gap="24">
            <Heading as="h2" textVariant="display-strong-s">
              Lo que nos contaron
            </Heading>
            <Text
              as="blockquote"
              textVariant="heading-default-l"
              margin="0"
              className="cita"
            >
              «{encuesta.exito}»
            </Text>
            <Text textVariant="body-default-s" onBackground="neutral-medium">
              Respondió: {encuesta.cargo.toLowerCase()}. Encuesta PROART,
              diciembre de 2026.
            </Text>
            <SmartLink href="/encuesta" suffixIcon="arrowRight">
              Ver la encuesta completa
            </SmartLink>
          </Column>
          <Column
            as="dl"
            margin="0"
            style={{ gridColumn: "span 2" }}
            m={{ style: { gridColumn: "auto" } }}
          >
            {[
              ["Abierto", encuesta.anosTexto],
              ["Rentable", encuesta.rentableTexto],
              ["Calificación artesanal", encuesta.artesanal ? "Sí" : "No"],
              ["Por qué aquí", encuesta.motivoTexto],
              [
                "Cómo llegan sus clientes",
                encuesta.difusion
                  .map((d, i) => (i ? d.toLowerCase() : d))
                  .join(" y "),
              ],
              ["En cinco años", encuesta.planTexto],
            ].map(([k, v], i) => (
              <Grid
                key={k}
                columns="3"
                gap="24"
                paddingY="16"
                borderTop={i > 0}
                s={{ columns: 1, gap: "4" }}
              >
                <Text
                  as="dt"
                  textVariant="label-default-m"
                  onBackground="neutral-medium"
                >
                  {k}
                </Text>
                <Text
                  as="dd"
                  textVariant="body-default-l"
                  margin="0"
                  style={{ gridColumn: "span 2" }}
                >
                  {v}
                </Text>
              </Grid>
            ))}
          </Column>
        </Grid>
      )}

      <Column maxWidth="l" paddingX="24" gap="32">
        <Column gap="12" maxWidth="40rem">
          <Heading as="h2" textVariant="display-strong-s">
            Cerca, a pie
          </Heading>
          <Text textVariant="body-default-l" onBackground="neutral-medium">
            Los otros salones y cuánto se camina desde {salon.nombre}.
          </Text>
        </Column>
        <Grid columns="3" gap="24" m={{ columns: 2 }} s={{ columns: 1 }}>
          {cerca.map(({ salon: v, metros: m }) => (
            <Card
              key={v.slug}
              href={`/salones/${v.slug}`}
              direction="column"
              fillWidth
              radius="l"
              border
              padding="0"
              overflow="hidden"
            >
              <Portada
                salon={v}
                foto={getFotos(v.slug)[0]}
                encuadre={v.encuadre}
                sizes="(max-width: 768px) 100vw, 400px"
              />
              <Row padding="20" horizontal="between" vertical="center" gap="16">
                <Column gap="4">
                  <Text textVariant="heading-strong-m">{v.nombre}</Text>
                  <Text
                    textVariant="body-default-s"
                    onBackground="neutral-medium"
                  >
                    {v.descripcion ?? v.calle}
                  </Text>
                </Column>
                <Column horizontal="end" gap="4">
                  <Text
                    textVariant="heading-strong-m"
                    onBackground="brand-strong"
                  >
                    {metros(m)}
                  </Text>
                  <Text
                    textVariant="body-default-s"
                    onBackground="neutral-medium"
                    style={{ whiteSpace: "nowrap" }}
                  >
                    {aPie(m)}
                  </Text>
                </Column>
              </Row>
            </Card>
          ))}
        </Grid>
        <Mapa solo={salon.slug} height="28rem" />
        <Row horizontal="between" gap="16" wrap>
          <Text textVariant="body-default-s" onBackground="neutral-medium">
            Distancias en línea recta; los minutos son aproximados.
          </Text>
          <SmartLink href={enGoogleMaps(salon)} suffixIcon="arrowUpRight">
            Abrir en Google Maps
          </SmartLink>
        </Row>
      </Column>

      <SmartLink
        href={`/salones/${otro.slug}`}
        className={`siguiente tono-${otro.fruta}`}
      >
        <Row
          maxWidth="l"
          paddingX="24"
          paddingY="40"
          horizontal="between"
          vertical="center"
          gap="24"
        >
          <Column gap="8">
            <Text textVariant="label-default-m" className="tinta">
              Siguiente en la rama
            </Text>
            <span className="siguienteNombre">{otro.nombre}</span>
          </Column>
          <FrutaArte fruta={otro.fruta} className="siguienteFruta" />
        </Row>
      </SmartLink>
    </Column>
  );
}
