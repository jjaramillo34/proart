import "@once-ui-system/core/css/styles.css";
import "@once-ui-system/core/css/tokens.css";
import "./huerto.css";

import {
  Button,
  Column,
  Row,
  SmartLink,
  Text,
  ThemeInit,
} from "@once-ui-system/core";
import type { Metadata } from "next";
import { Caprasimo, Figtree } from "next/font/google";
import { Providers } from "@/components/Providers";
import { style } from "@/resources/once-ui.config";

const heading = Caprasimo({
  variable: "--font-heading",
  weight: "400",
  subsets: ["latin"],
});
const body = Figtree({ variable: "--font-body", subsets: ["latin"] });
const label = Figtree({ variable: "--font-label", subsets: ["latin"] });
const code = Figtree({ variable: "--font-code", subsets: ["latin"] });

// Dirección pública del sitio (para las tarjetas al compartir). En local, localhost.
const sitio = process.env.VERCEL
  ? "https://proart-green.vercel.app"
  : "http://localhost:3000";

const descripcion =
  "Salones de belleza en Ambato, Ecuador: dónde están y cómo llegar a cada uno.";

export const metadata: Metadata = {
  metadataBase: new URL(sitio),
  title: { default: "Salones de Ambato", template: "%s | Salones de Ambato" },
  description: descripcion,
  openGraph: {
    type: "website",
    locale: "es_EC",
    siteName: "Salones de Ambato",
    title: "Salones de Ambato",
    description: descripcion,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Salones de Ambato",
    description: descripcion,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Row
      as="html"
      lang="es-EC"
      suppressHydrationWarning
      className={[heading, body, label, code].map((f) => f.variable).join(" ")}
    >
      <head>
        <ThemeInit config={style} />
      </head>
      <Providers>
        <Column
          as="body"
          background="page"
          fillWidth
          margin="0"
          padding="0"
          minHeight="100vh"
        >
          <Row
            as="header"
            fillWidth
            horizontal="center"
            paddingY="16"
            className="cabecera"
          >
            <Row
              maxWidth="l"
              paddingX="24"
              horizontal="between"
              vertical="center"
              gap="16"
            >
              <SmartLink href="/" className="marca">
                Salones de Ambato
              </SmartLink>
              <Row gap="8">
                <Row s={{ hide: true }}>
                  <Button variant="ghost" size="s" href="/#salones">
                    Salones
                  </Button>
                </Row>
                <Button
                  variant="ghost"
                  size="s"
                  href="/encuesta"
                  prefixIcon="barChart"
                >
                  Encuesta
                </Button>
                <Button variant="ghost" size="s" href="/#mapa" prefixIcon="map">
                  Mapa
                </Button>
              </Row>
            </Row>
          </Row>
          {children}
          <Row
            as="footer"
            fillWidth
            horizontal="center"
            paddingY="40"
            borderTop
          >
            <Column maxWidth="l" paddingX="24" gap="8">
              <Text textVariant="body-default-s" onBackground="neutral-medium">
                Proyecto de la Carrera de Belleza, PROART · Ambato, Ecuador ·
                2026
              </Text>
              <Text textVariant="body-default-s" onBackground="neutral-medium">
                Elaborado por Dayana Izurieta, Cristina Bustos León, Jenifer
                Carrasco y Estefanía Pérez. Tutor: Ing. Mauricio Quispe.
              </Text>
            </Column>
          </Row>
        </Column>
      </Providers>
    </Row>
  );
}
