/**
 * Título y descripción al compartir una página. En Next, el openGraph de una página
 * reemplaza entero al del layout, así que se repiten los datos comunes.
 */
export function compartir(titulo: string, descripcion: string, url: string) {
  return {
    openGraph: {
      type: "website" as const,
      locale: "es_EC",
      siteName: "Salones de Ambato",
      title: titulo,
      description: descripcion,
      url,
    },
    twitter: {
      card: "summary_large_image" as const,
      title: titulo,
      description: descripcion,
    },
  };
}
