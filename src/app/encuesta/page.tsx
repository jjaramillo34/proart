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
import { FrutaArte } from "@/components/FrutaArte";
import {
  BarrasSalon,
  Cita,
  Huerto,
  Racimos,
  frutaDe,
  hablaDeConstancia,
} from "@/components/Encuesta";
import {
  contar,
  encuestas,
  mediana,
  type Encuesta,
} from "@/resources/encuestas";
import type { Fruta } from "@/resources/salones";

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
      : `${(m / 12).toLocaleString("es-EC", { maximumFractionDigits: 1 })} años`;
const anos = (a: number) =>
  a < 1 ? `${Math.round(a * 12)} meses` : a === 1 ? "1 año" : `${a} años`;

/** Agrupa las encuestas por respuesta, de la más repetida a la menos. */
function agrupar<K extends string>(clave: (e: Encuesta) => K[]) {
  return contar(encuestas.flatMap(clave)).map(({ nombre }) => ({
    nombre,
    lista: encuestas.filter((e) => clave(e).includes(nombre)),
  }));
}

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
    .map((e) => ({
      encuesta: e,
      valor: e.rentableMeses,
      texto: meses(e.rentableMeses),
      destacada: e.rentableMeses <= medianaMeses,
    }));
  const antiguedad = [...encuestas]
    .sort((a, b) => b.anos - a.anos)
    .map((e) => ({ encuesta: e, valor: e.anos, texto: anos(e.anos) }));
  const difusion = agrupar((e) => e.difusion);
  const motivos = agrupar((e) => [e.motivo]);
  const planes = agrupar((e) => [e.plan]);
  const noConocen = encuestas.filter((e) => !e.conoceBeneficios).length;
  const constancia = encuestas.filter((e) => hablaDeConstancia(e.exito)).length;
  const sinCalificacion = encuestas.filter((e) => !e.artesanal);

  const datos: { valor: string; texto: string; fruta: Fruta }[] = [
    { valor: String(n), texto: "salones respondieron", fruta: "guaba" },
    {
      valor: medianaMeses < 12 ? `${medianaMeses} meses` : meses(medianaMeses),
      texto: "tardó la mitad en ser rentable",
      fruta: "uva",
    },
    {
      valor: `${artesanos} de ${n}`,
      texto: "tienen calificación artesanal",
      fruta: "claudia",
    },
    { valor: `${crecer} de ${n}`, texto: "planean crecer", fruta: "pera" },
  ];

  return (
    <Column as="main" fillWidth horizontal="center">
      <Column fillWidth horizontal="center" className="huerto">
        <Column
          maxWidth="l"
          paddingX="24"
          paddingTop="40"
          paddingBottom="80"
          gap="48"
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
          <ul className="mosaico">
            {datos.map((d) => (
              <li key={d.texto} className={`mosaicoDato tono-${d.fruta}`}>
                <FrutaArte fruta={d.fruta} className="mosaicoFruta" />
                <span className="mosaicoValor">{d.valor}</span>
                <span className="mosaicoTexto">{d.texto}</span>
              </li>
            ))}
          </ul>
        </Column>
      </Column>

      <Seccion
        titulo="¿Cuándo empezaron a ganar?"
        texto={`La mitad fue rentable en ${medianaMeses} meses o menos (en rojo). Dos lo fueron desde el primer día; Antonio Blanco tardó unos cinco años.`}
      >
        <BarrasSalon filas={rentable} etiqueta="Tiempo hasta ser rentable" />
      </Seccion>

      <Banda tono="uva">
        <Grid columns="2" gap="64" s={{ columns: 1 }}>
          <Bloque
            titulo="Cómo los encuentra la gente"
            texto="Las recomendaciones y las redes sociales empatan. Solo dos pagan publicidad o volantes. Varios nombraron más de una."
          >
            <Racimos grupos={difusion} etiqueta="Cómo llegan los clientes" />
          </Bloque>
          <Bloque
            titulo="Calificación artesanal"
            texto={`${artesanos} de ${n} la tienen y la valoran por los beneficios tributarios. ${noConocen} de ${n} dicen no conocer esos beneficios.`}
          >
            <Column gap="20">
              <Huerto encuestas={encuestas} />
              <Text textVariant="body-default-m" className="tinta">
                <strong>En color:</strong> tienen calificación ({artesanos}).{" "}
                <strong>Apagadas:</strong>{" "}
                {sinCalificacion
                  .map((e) => e.negocio)
                  .join(", ")
                  .replace(/, ([^,]*)$/, " y $1")}
                .
              </Text>
            </Column>
          </Bloque>
        </Grid>
      </Banda>

      <Banda tono="guaba">
        <Grid columns="2" gap="64" s={{ columns: 1 }}>
          <Bloque
            titulo="Por qué eligieron el lugar"
            texto="La mayoría no buscó una zona: encontró un local libre y se quedó."
          >
            <Racimos grupos={motivos} etiqueta="Motivo para elegir el lugar" />
          </Bloque>
          <Bloque
            titulo="Dentro de cinco años"
            texto={`${crecer} de ${n} quieren crecer. Abrir otra sucursal es el plan más repetido.`}
          >
            <Racimos grupos={planes} etiqueta="Planes a cinco años" />
          </Bloque>
        </Grid>
      </Banda>

      <Seccion
        titulo="¿Cuánto llevan abiertos?"
        texto="Desde 40 años hasta seis meses en su local actual."
      >
        <BarrasSalon filas={antiguedad} etiqueta="Años abiertos" />
      </Seccion>

      <section className="banda bandaOscura">
        <Column maxWidth="l" paddingX="24" gap="40" className="bandaContenido">
          <Column gap="12" maxWidth="44rem">
            <Heading as="h2" textVariant="display-strong-s" className="crema">
              La clave del éxito, en sus palabras
            </Heading>
            <Text textVariant="body-default-l" className="cremaSuave">
              Respuestas a «¿en qué se basa el éxito o fracaso de un negocio
              como el suyo?».{" "}
              <mark className="clave">
                {constancia} de {n}
              </mark>{" "}
              hablan de constancia o perseverancia.
            </Text>
          </Column>
          <div className="citas">
            {encuestas.map((e) => (
              <Cita key={e.negocio} encuesta={e} />
            ))}
          </div>
        </Column>
      </section>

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
              className="tablaFila"
            >
              <Row gap="8" vertical="center">
                <FrutaArte fruta={frutaDe(e)} className="tablaFruta" />
                <Text textVariant="heading-strong-s">
                  {e.salon ? (
                    <SmartLink href={`/salones/${e.salon}`}>
                      {e.negocio}
                    </SmartLink>
                  ) : (
                    e.negocio
                  )}
                </Text>
              </Row>
              <Text textVariant="body-default-s">{e.anosTexto}</Text>
              <Text textVariant="body-default-s">{e.rentableTexto}</Text>
              <Row>
                <span className={e.artesanal ? "chip si" : "chip no"}>
                  {e.artesanal ? "Sí" : "No"}
                </span>
              </Row>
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

/** Franja de color a todo lo ancho, con el contenido centrado. */
function Banda({ tono, children }: { tono: Fruta; children: React.ReactNode }) {
  return (
    <section className={`banda tono-${tono}`}>
      <Column maxWidth="l" paddingX="24" className="bandaContenido">
        {children}
      </Column>
    </section>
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
    <section className="banda">
      <Column maxWidth="l" paddingX="24" gap="32" className="bandaContenido">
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
    </section>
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
        <Heading as="h2" textVariant="display-strong-xs" className="tinta">
          {titulo}
        </Heading>
        <Text textVariant="body-default-m" className="tinta">
          {texto}
        </Text>
      </Column>
      {children}
    </Column>
  );
}
