"use client";

import { BarChart } from "@once-ui-system/core/data";

type Fila = { nombre: string; total: number };

const formatos = {
  meses: (m: number) =>
    m === 0
      ? "Desde el inicio"
      : m < 12
        ? `${m} meses`
        : `${+(m / 12).toFixed(1)} años`,
  anos: (v: number) => (v < 1 ? `${Math.round(v * 12)} meses` : `${v} años`),
};

export function Barras({
  filas,
  etiqueta,
  horizontal,
  alto = "18rem",
  formato,
}: {
  filas: Fila[];
  etiqueta: string;
  horizontal?: boolean;
  alto?: `${number}rem`;
  formato?: keyof typeof formatos;
}) {
  return (
    <BarChart
      data={filas}
      xKey="nombre"
      series={{
        key: "total",
        label: etiqueta,
        color: "brand",
        format: formato && formatos[formato],
      }}
      orientation={horizontal ? "horizontal" : "vertical"}
      grid={horizontal ? "x" : "y"}
      legend={{ display: false }}
      height={alto}
      aria-label={etiqueta}
      locale="es-EC"
    />
  );
}
