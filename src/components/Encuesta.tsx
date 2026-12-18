import Link from "next/link";
import { Fragment } from "react";
import { FrutaArte } from "./FrutaArte";
import { salones, type Fruta } from "@/resources/salones";
import type { Encuesta } from "@/resources/encuestas";

/** Cada encuesta está enlazada a su salón: de ahí salen su fruta y su nombre corto. */
const salonDe = (e: Encuesta) => salones.find((s) => s.slug === e.salon);
export const frutaDe = (e: Encuesta): Fruta => salonDe(e)?.fruta ?? "mora";
export const nombreDe = (e: Encuesta) => salonDe(e)?.nombre ?? e.negocio;
const enlace = (e: Encuesta) => (e.salon ? `/salones/${e.salon}` : "/encuesta");

export type FilaBarra = {
  encuesta: Encuesta;
  valor: number;
  texto: string;
  destacada?: boolean;
};

/**
 * Barras por salón: fruta y nombre a la izquierda, una barra delgada y el valor al final.
 * El color solo marca el grupo destacado; el resto va en un tono apagado.
 */
export function BarrasSalon({
  filas,
  etiqueta,
}: {
  filas: FilaBarra[];
  etiqueta: string;
}) {
  const max = Math.max(...filas.map((f) => f.valor));
  return (
    <ol className="barras" aria-label={etiqueta}>
      {filas.map((f) => {
        const nombre = nombreDe(f.encuesta);
        return (
          <li
            key={f.encuesta.negocio}
            className={f.destacada ? "barra destacada" : "barra"}
          >
            <Link
              href={enlace(f.encuesta)}
              className="barraFila"
              aria-label={`${nombre}: ${f.texto}`}
            >
              <FrutaArte fruta={frutaDe(f.encuesta)} className="barraFruta" />
              <span className="barraNombre">{nombre}</span>
              <span className="barraPista">
                {f.valor > 0 && (
                  <span
                    className="barraMarca"
                    style={{ "--v": f.valor / max } as React.CSSProperties}
                  />
                )}
                <span className="barraValor">{f.texto}</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

/**
 * Cada respuesta con las frutas de los salones que la dieron.
 * El total va en grande; la respuesta más repetida (o las empatadas) en rojo.
 */
export function Racimos({
  grupos,
  etiqueta,
}: {
  grupos: { nombre: string; lista: Encuesta[] }[];
  etiqueta: string;
}) {
  const max = Math.max(...grupos.map((g) => g.lista.length));
  return (
    <ul className="racimos" aria-label={etiqueta}>
      {grupos.map((g) => (
        <li
          key={g.nombre}
          className={g.lista.length === max ? "racimo primero" : "racimo"}
        >
          <span className="racimoTotal">{g.lista.length}</span>
          <span className="racimoNombre">{g.nombre}</span>
          <span className="racimoFrutas">
            {g.lista.map((e) => (
              <Link
                key={e.negocio}
                href={enlace(e)}
                className="racimoFruta"
                title={nombreDe(e)}
                aria-label={nombreDe(e)}
              >
                <FrutaArte fruta={frutaDe(e)} />
              </Link>
            ))}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Las 11 frutas: en color las que tienen calificación, apagadas las que no. */
export function Huerto({ encuestas }: { encuestas: Encuesta[] }) {
  const orden = [...encuestas].sort(
    (a, b) => Number(b.artesanal) - Number(a.artesanal),
  );
  return (
    <ul className="huertoFrutas">
      {orden.map((e) => (
        <li key={e.negocio}>
          <Link
            href={enlace(e)}
            className={e.artesanal ? "huertoFruta" : "huertoFruta sin"}
            title={`${nombreDe(e)}: ${e.artesanal ? "con" : "sin"} calificación`}
            aria-label={`${nombreDe(e)}: ${e.artesanal ? "con" : "sin"} calificación`}
          >
            <FrutaArte fruta={frutaDe(e)} />
          </Link>
        </li>
      ))}
    </ul>
  );
}

const CLAVE = /(constancia|constantemente|constante|perseverancia)/gi;
export const hablaDeConstancia = (texto: string) =>
  /constan|persever/i.test(texto);

/** Una cita con las palabras de constancia resaltadas. */
export function Cita({ encuesta }: { encuesta: Encuesta }) {
  const partes = encuesta.exito.split(CLAVE);
  return (
    <figure className={`citaTarjeta tono-${frutaDe(encuesta)}`}>
      <FrutaArte fruta={frutaDe(encuesta)} className="citaFruta" />
      <blockquote className="citaTexto">
        «
        {partes.map((p, i) =>
          i % 2 ? (
            <mark key={i} className="clave">
              {p}
            </mark>
          ) : (
            <Fragment key={i}>{p}</Fragment>
          ),
        )}
        »
      </blockquote>
      <figcaption className="citaAutor">
        <Link href={enlace(encuesta)}>{nombreDe(encuesta)}</Link>
      </figcaption>
    </figure>
  );
}
