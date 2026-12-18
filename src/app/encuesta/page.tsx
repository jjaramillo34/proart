import {
  Column,
  Grid,
  Heading,
  Row,
  SmartLink,
  Text,
} from "@once-ui-system/core";
import type { Metadata } from "next";
import { compartir } from "@/lib/compartir";
import { Barras } from "@/components/Graficos";
import { contar, encuestas, mediana } from "@/resources/encuestas";

const descripcion =
  "Lo que respondieron 11 salones de belleza de Ambato sobre rentabilidad, clientes y planes.";

export const metadata: Metadata = {
  title: "Encuesta",
  description: descripcion,
  ...compartir("Encuesta PROART · Salones de Ambato", descripcion, "/encuesta"),
};

const meses = (m: number) =>
  m === 0
    ? "Desde el inicio"
    : m < 12
      ? `${m} meses`
      : `${+(m / 12).toFixed(1)} años`;

export default function EncuestaPage() {
  const n = encuestas.length;
  const artesanos = encuestas.filter((e) => e.artesanal).length;
  const crecer = encuestas.filter((e) =>
    [
      "Otra sucursal",
      "Ampliar el local",
      "Franquicia",
      "Más servicios",
    ].includes(e.plan),
  ).length;
  const medianaMeses = mediana(encuestas.map((e) => e.rentableMeses));
  const rentable = [...encuestas]
    .sort((a, b) => a.rentableMeses - b.rentableMeses)
    .map((e) => ({ nombre: e.negocio, total: e.rentableMeses }));
  const antiguedad = [...encuestas]
    .sort((a, b) => b.anos - a.anos)
    .map((e) => ({ nombre: e.negocio, total: e.anos }));
  const difusion = contar(encuestas.flatMap((e) => e.difusion));
  const motivos = contar(encuestas.map((e) => e.motivo));
  const planes = contar(encuestas.map((e) => e.plan));
  const artesanal = [
    { nombre: "Tienen calificación", total: artesanos },
    { nombre: "No la tienen", total: n - artesanos },
  ];
  const noConocen = encuestas.filter((e) => !e.conoceBeneficios).length;

  const datos = [
    { valor: String(n), texto: "salones respondieron" },
    {
      valor: medianaMeses < 12 ? `${medianaMeses} meses` : meses(medianaMeses),
      texto: "tardó la mitad en ser rentable",
    },
    { valor: `${artesanos} de ${n}`, texto: "tienen calificación artesanal" },
    { valor: `${crecer} de ${n}`, texto: "planean crecer" },
  ];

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
          paddingBottom="64"
          gap="40"
        >
          <Column gap="20">
            <Text textVariant="label-default-m" className="tinta fichaTipo">
              Encuesta PROART · Diciembre 2026
            </Text>
            <h1 className="titular">
              Lo que nos contaron <em>11 salones</em>
            </h1>
            <Column maxWidth="40rem">
              <Text textVariant="body-default-xl" className="tinta">
                Visitamos peluquerías y estudios de belleza de Ambato y les
                preguntamos cuánto tardaron en ser rentables, cómo llegan sus
                clientes y qué planean para los próximos cinco años.
              </Text>
            </Column>
          </Column>
          <Grid columns="4" gap="32" m={{ columns: 2 }} className="fichaDatos">
            {datos.map((d) => (
              <Column key={d.texto} gap="8">
                <span className="fichaDato encuestaDato">{d.valor}</span>
                <Text textVariant="body-default-m" className="tinta">
                  {d.texto}
                </Text>
              </Column>
            ))}
          </Grid>
        </Column>
      </Column>

      <Seccion
        titulo="¿Cuándo empezaron a ganar?"
        texto={`La mitad fue rentable en ${medianaMeses} meses o menos. Dos lo fueron desde el primer día; Antonio Blanco tardó unos cinco años.`}
      >
        <Barras
          filas={rentable}
          etiqueta="Meses hasta ser rentable"
          horizontal
          alto="30rem"
          formato="meses"
        />
      </Seccion>

      <Grid maxWidth="l" paddingX="24" columns="2" gap="56" s={{ columns: 1 }}>
        <Bloque
          titulo="Cómo los encuentra la gente"
          texto="Las recomendaciones y las redes sociales empatan. Solo dos pagan publicidad o volantes."
        >
          <Barras
            filas={difusion}
            etiqueta="Negocios que lo mencionan"
            horizontal
            alto="12rem"
          />
        </Bloque>
        <Bloque
          titulo="Calificación artesanal"
          texto={`La valoran por los beneficios tributarios. ${noConocen} de ${n} dicen no conocer esos beneficios.`}
        >
          <Column gap="24" paddingY="16">
            <ul
              className="puntos"
              aria-label={`${artesanos} de ${n} tienen calificación artesanal`}
            >
              {[...encuestas]
                .sort((a, b) => Number(b.artesanal) - Number(a.artesanal))
                .map((e) => (
                  <li
                    key={e.negocio}
                    className={e.artesanal ? "punto lleno" : "punto"}
                    title={e.negocio}
                  />
                ))}
            </ul>
            <Row gap="24" wrap>
              {artesanal.map((a, i) => (
                <Row key={a.nombre} gap="8" vertical="center">
                  <span
                    className={i === 0 ? "punto lleno mini" : "punto mini"}
                  />
                  <Text textVariant="body-default-m">
                    {a.nombre}: <strong>{a.total}</strong>
                  </Text>
                </Row>
              ))}
            </Row>
          </Column>
        </Bloque>
        <Bloque
          titulo="Por qué eligieron el lugar"
          texto="La mayoría no buscó una zona: encontró un local libre y se quedó."
        >
          <Barras filas={motivos} etiqueta="Negocios" horizontal alto="18rem" />
        </Bloque>
        <Bloque
          titulo="Dentro de cinco años"
          texto="Abrir otra sucursal es el plan más repetido."
        >
          <Barras filas={planes} etiqueta="Negocios" horizontal alto="18rem" />
        </Bloque>
      </Grid>

      <Seccion
        titulo="¿Cuánto llevan abiertos?"
        texto="Desde 40 años hasta seis meses en su local actual."
      >
        <Barras
          filas={antiguedad}
          etiqueta="Años"
          horizontal
          alto="30rem"
          formato="anos"
        />
      </Seccion>

      <Seccion
        titulo="La clave del éxito, en sus palabras"
        texto="Respuestas a «¿en qué se basa el éxito o fracaso de un negocio como el suyo?»"
      >
        <Grid columns="3" gap="16" m={{ columns: 2 }} s={{ columns: 1 }}>
          {encuestas.map((e) => (
            <Column
              key={e.negocio}
              as="figure"
              margin="0"
              padding="24"
              gap="16"
              background="surface"
              border
              radius="l"
            >
              <Text as="blockquote" textVariant="body-default-l" margin="0">
                «{e.exito}»
              </Text>
              <Text
                as="figcaption"
                textVariant="label-default-s"
                onBackground="brand-medium"
              >
                {e.negocio}
              </Text>
            </Column>
          ))}
        </Grid>
      </Seccion>

      <Seccion
        titulo="Las 11 respuestas"
        texto="Resumen por negocio. Los nombres de las personas encuestadas no se publican."
      >
        <Column
          fillWidth
          background="surface"
          border
          radius="l"
          overflow="hidden"
        >
          <Grid
            columns="5"
            gap="16"
            paddingX="24"
            paddingY="16"
            borderBottom
            s={{ hide: true }}
            className="tablaCabecera"
          >
            <Text textVariant="label-strong-s">Negocio</Text>
            <Text textVariant="label-strong-s">Abierto</Text>
            <Text textVariant="label-strong-s">Rentable</Text>
            <Text textVariant="label-strong-s">Artesanal</Text>
            <Text textVariant="label-strong-s">En 5 años</Text>
          </Grid>
          {encuestas.map((e, i) => (
            <Grid
              key={e.negocio}
              columns="5"
              gap="16"
              paddingX="24"
              paddingY="16"
              borderTop={i > 0}
              s={{ columns: 1, gap: "4" }}
            >
              <Text textVariant="heading-strong-s">
                {e.salon ? (
                  <SmartLink href={`/salones/${e.salon}`}>
                    {e.negocio}
                  </SmartLink>
                ) : (
                  e.negocio
                )}
              </Text>
              <Text textVariant="body-default-s">{e.anosTexto}</Text>
              <Text textVariant="body-default-s">{e.rentableTexto}</Text>
              <Text textVariant="body-default-s">
                {e.artesanal ? "Sí" : "No"}
              </Text>
              <Text textVariant="body-default-s">{e.planTexto}</Text>
            </Grid>
          ))}
        </Column>
        <Row>
          <Text textVariant="body-default-s" onBackground="neutral-medium">
            Fuente: encuestas del Instituto de Capacitación de Artesanos PROART,
            diciembre de 2026.
          </Text>
        </Row>
      </Seccion>
    </Column>
  );
}

function Seccion({
  titulo,
  texto,
  children,
}: {
  titulo: string;
  texto: string;
  children: React.ReactNode;
}) {
  return (
    <Column maxWidth="l" paddingX="24" gap="32">
      <Column gap="12" maxWidth="44rem">
        <Heading as="h2" textVariant="display-strong-s">
          {titulo}
        </Heading>
        <Text textVariant="body-default-l" onBackground="neutral-medium">
          {texto}
        </Text>
      </Column>
      {children}
    </Column>
  );
}

function Bloque({
  titulo,
  texto,
  children,
}: {
  titulo: string;
  texto: string;
  children: React.ReactNode;
}) {
  return (
    <Column gap="24">
      <Column gap="8">
        <Heading as="h2" textVariant="display-strong-xs">
          {titulo}
        </Heading>
        <Text textVariant="body-default-m" onBackground="neutral-medium">
          {texto}
        </Text>
      </Column>
      {children}
    </Column>
  );
}
