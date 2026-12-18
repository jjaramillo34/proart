"use client";

import { Button, Column, Text } from "@once-ui-system/core";
import {
  Map as MapaBase,
  MapMarkers,
  MapPin,
  MapPopup,
} from "@once-ui-system/core/map";
import { useMemo, useState } from "react";
import { comoLlegar } from "@/lib/salones";
import { type Salon, salones } from "@/resources/salones";

type Punto = Salon & { id: string; position: [number, number] };

export function Mapa({
  solo,
  height = "32rem",
}: {
  solo?: string;
  height?: `${number}rem`;
}) {
  const [activo, setActivo] = useState<string | undefined>(solo);
  const puntos = useMemo<Punto[]>(
    () => salones.map((s) => ({ ...s, id: s.slug, position: [s.lng, s.lat] })),
    [],
  );
  const centro = puntos.find((p) => p.id === solo);
  const abierto = solo ? undefined : puntos.find((p) => p.id === activo);

  return (
    <MapaBase
      fillWidth
      height={height}
      radius="l"
      border
      overflow="hidden"
      cooperativeGestures
      controls
      labels={{
        map: "Mapa de los salones",
        zoomIn: "Acercar",
        zoomOut: "Alejar",
        unavailable: "Mapa no disponible",
      }}
      {...(centro
        ? { defaultViewport: { center: centro.position, zoom: 17 } }
        : {
            bounds: puntos.map((p) => p.position),
            boundsPadding: 90,
            boundsMaxZoom: 17,
          })}
    >
      <MapMarkers
        items={puntos}
        activeId={activo}
        // Salones muy cercanos (Zenda y Studio Gaby a 7 m, Trucco y Antonio Blanco a 20 m) se juntan en un pin con sus nombres.
        cluster={{ radius: solo ? 60 : 45, maxZoom: 18 }}
        clusterLabel={(n) => `${n} salones, acercar`}
        renderCluster={({ items, zoomIn }) => (
          <MapPin
            tone="brand"
            active={items.some((p) => p.id === activo)}
            onClick={zoomIn}
          >
            {items.length <= 4
              ? items.map((p) => p.nombre).join(" · ")
              : `${items.length} salones`}
          </MapPin>
        )}
        renderItem={(p) => (
          <MapPin
            tone="brand"
            active={p.id === activo}
            {...(solo
              ? { href: `/salones/${p.slug}` }
              : { onClick: () => setActivo(p.id) })}
          >
            {p.nombre}
          </MapPin>
        )}
      />
      {abierto && (
        <MapPopup
          position={abierto.position}
          closeLabel="Cerrar"
          onClose={() => setActivo(undefined)}
        >
          <Column gap="12" padding="16" minWidth="14rem">
            <Column gap="4">
              <Text textVariant="heading-strong-s">{abierto.nombre}</Text>
              <Text textVariant="body-default-s" onBackground="neutral-medium">
                {abierto.calle}
              </Text>
            </Column>
            <Button size="s" href={`/salones/${abierto.slug}`}>
              Ver salón
            </Button>
            <Button size="s" variant="secondary" href={comoLlegar(abierto)}>
              Cómo llegar
            </Button>
          </Column>
        </MapPopup>
      )}
    </MapaBase>
  );
}
