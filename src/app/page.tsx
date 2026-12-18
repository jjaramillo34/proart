import {
  Button,
  Column,
  Grid,
  Heading,
  Icon,
  Row,
  SmartLink,
  Text,
} from "@once-ui-system/core";
import { Mapa } from "@/components/Mapa";
import { Portada } from "@/components/Portada";
import { Rama } from "@/components/Rama";
import { getFotos } from "@/lib/fotos";
import { comoLlegar, metros, vecinos } from "@/lib/salones";
import { salones } from "@/resources/salones";

export default function Inicio() {
  return (
    <Column
      as="main"
      fillWidth
      horizontal="center"
      gap="104"
      paddingBottom="104"
    >
      <Column fillWidth horizontal="center" className="huerto">
        <Column
          maxWidth="l"
          paddingX="24"
          paddingTop="40"
          paddingBottom="24"
          gap="24"
        >
          <h1 className="titular">
            Belleza en las calles <em>con nombre de fruta</em>
          </h1>
          <Row
            gap="24"
            vertical="center"
            horizontal="between"
            s={{ direction: "column", horizontal: "start" }}
          >
            <Text
              textVariant="body-default-xl"
              className="tintaHuerto"
              style={{ maxWidth: "34rem" }}
            >
              Salones de belleza de Ficoa y el centro de Ambato: conoce su
              entrada, mira qué tienen cerca y llega sin dar vueltas.
            </Text>
            <Button size="l" href="#mapa" prefixIcon="map">
              Ver el mapa
            </Button>
          </Row>
        </Column>
        <Rama />
      </Column>

      <Column
        id="salones"
        maxWidth="l"
        paddingX="24"
        gap="40"
        className="ancla"
      >
        <Heading as="h2" textVariant="display-strong-s">
          Los salones
        </Heading>
        <Grid columns="2" gap="40" s={{ columns: 1 }}>
          {salones.map((s) => {
            const cerca = vecinos(s)[0];
            return (
              <Column key={s.slug} as="article" gap="20">
                <SmartLink
                  href={`/salones/${s.slug}`}
                  className="portadaLink"
                  aria-label={`Ver ${s.nombre}`}
                >
                  <Portada
                    salon={s}
                    foto={getFotos(s.slug)[0]}
                    encuadre={s.encuadre}
                  />
                </SmartLink>
                <Row horizontal="between" vertical="start" gap="16">
                  <Column gap="4">
                    <Heading as="h3" textVariant="display-strong-xs">
                      <SmartLink href={`/salones/${s.slug}`}>
                        {s.nombre}
                      </SmartLink>
                    </Heading>
                    {s.descripcion && (
                      <Text textVariant="body-default-m">{s.descripcion}</Text>
                    )}
                    <Text
                      textVariant="body-default-m"
                      onBackground="neutral-medium"
                    >
                      {s.calle}
                    </Text>
                    {cerca && (
                      <Text
                        textVariant="body-default-s"
                        onBackground="neutral-medium"
                      >
                        A {metros(cerca.metros)} de {cerca.salon.nombre}
                      </Text>
                    )}
                  </Column>
                  <Button
                    variant="secondary"
                    size="s"
                    href={comoLlegar(s)}
                    prefixIcon="mapPin"
                  >
                    Cómo llegar
                  </Button>
                </Row>
              </Column>
            );
          })}
        </Grid>
      </Column>

      <SmartLink href="/encuesta" className="siguiente tono-berenjena">
        <Row
          maxWidth="l"
          paddingX="24"
          paddingY="56"
          horizontal="between"
          vertical="center"
          gap="32"
          s={{ direction: "column", horizontal: "start" }}
        >
          <Column gap="12" maxWidth="40rem">
            <Text textVariant="label-default-m" className="tinta fichaTipo">
              Encuesta PROART
            </Text>
            <span className="siguienteNombre">
              Lo que nos contaron 11 salones
            </span>
            <Text textVariant="body-default-l" className="tinta">
              Cuánto tardaron en ser rentables, cómo llegan sus clientes y qué
              planean para los próximos cinco años.
            </Text>
          </Column>
          <Row gap="8" vertical="center" className="tinta">
            <Text textVariant="label-strong-l">Ver resultados</Text>
            <Icon name="arrowRight" />
          </Row>
        </Row>
      </SmartLink>

      <Column id="mapa" maxWidth="l" paddingX="24" gap="32" className="ancla">
        <Column gap="12" maxWidth="40rem">
          <Heading as="h2" textVariant="display-strong-s">
            Todos en el mapa
          </Heading>
          <Text textVariant="body-default-l" onBackground="neutral-medium">
            Amelia, Nicol&apos;s, Antonio Blanco y Trucco están a pasos uno del
            otro, y Luna Bloom y Alma Nova, vecinas en el mismo edificio, un
            poco más arriba en Los Guaytambos. Eve Linda queda más al norte, en
            Las Berenjenas, y Magus, Zenda, Studio Gaby y Peluquería Cebra están
            al otro lado, hacia el centro, en la Luis A. Martínez.
          </Text>
        </Column>
        <Mapa />
      </Column>
    </Column>
  );
}
