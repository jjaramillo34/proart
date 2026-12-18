import type { Fruta } from "@/resources/salones";

const hoja = (
  <path d="M60 24c8-18 28-22 42-15-5 15-24 24-42 15Z" fill="#4F8A3A" />
);

const arte: Record<Fruta, React.ReactNode> = {
  guaytambo: (
    <>
      <path
        d="M60 24c26-12 50 8 50 40 0 34-28 58-50 64C38 122 10 98 10 64c0-32 24-52 50-40Z"
        fill="#F58A4B"
      />
      <path
        d="M60 24c26-12 50 8 50 40 0 34-28 58-50 64 22-30 24-74 0-104Z"
        fill="#E4573D"
      />
      <ellipse
        cx="33"
        cy="54"
        rx="8"
        ry="15"
        fill="#FFC79A"
        transform="rotate(18 33 54)"
      />
    </>
  ),
  manzana: (
    <>
      <path
        d="M60 32c18-14 50-8 50 28 0 34-24 66-38 66-6 0-8-3-12-3s-6 3-12 3C34 126 10 94 10 60c0-36 32-42 50-28Z"
        fill="#C92F3A"
      />
      <path
        d="M110 60c0 34-24 66-38 66 16-22 26-58 16-91 13 2 22 10 22 25Z"
        fill="#A11D35"
      />
      <ellipse
        cx="32"
        cy="57"
        rx="7"
        ry="14"
        fill="#F28B82"
        transform="rotate(14 32 57)"
      />
    </>
  ),
  berenjena: (
    <>
      <path
        d="M60 26c22 0 26 18 31 38 5 18 13 26 7 44-6 16-22 22-38 22s-32-6-38-22c-6-18 2-26 7-44 5-20 9-38 31-38Z"
        fill="#6B1D4A"
      />
      <path
        d="M91 64c5 18 13 26 7 44-6 16-22 22-38 22 24-16 28-40 22-84 4 5 7 11 9 18Z"
        fill="#4A1035"
      />
      <ellipse
        cx="39"
        cy="80"
        rx="6"
        ry="17"
        fill="#B05C8C"
        transform="rotate(14 39 80)"
      />
      <path
        d="M60 18c14 0 25 8 27 24-9-1-12 2-16 8-4-5-7-7-11-7s-7 2-11 7c-4-6-7-9-16-8 2-16 13-24 27-24Z"
        fill="#4F8A3A"
      />
    </>
  ),
  // Vaina de guaba: larga, curva y con los bultos de sus semillas.
  guaba: (
    <>
      <path
        d="M58 28c20 0 30 22 28 52-2 26-14 46-28 50-9 2-13-6-9-16 7-18 9-44 1-66-3-10-1-20 8-20Z"
        fill="#7DAA45"
      />
      <path
        d="M86 80c-2 26-14 46-28 50 14-14 22-40 20-70 0-14-4-24-10-30 12 6 20 26 18 50Z"
        fill="#5E8A32"
      />
      <path
        d="M55 52c8 2 16 1 23-3M55 72c8 2 16 1 23-3M53 92c7 2 15 1 21-3M50 111c6 2 12 1 17-3"
        stroke="#5E8A32"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <ellipse cx="58" cy="60" rx="4" ry="14" fill="#B5D67F" />
    </>
  ),
  mora: (
    <>
      <path
        d="M60 130C36 122 18 96 20 66c2-22 20-34 40-34s38 12 40 34c2 30-16 56-40 64Z"
        fill="#4B1238"
      />
      {[
        [40, 50],
        [60, 46],
        [80, 50],
        [32, 70],
        [51, 68],
        [70, 68],
        [88, 70],
        [41, 89],
        [60, 89],
        [79, 89],
        [51, 108],
        [69, 108],
      ].map(([x, y]) => (
        <circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r="11"
          fill="#8A2A63"
          stroke="#4B1238"
          strokeWidth="2"
        />
      ))}
    </>
  ),
  // Racimo de uvas: filas de granos que se angostan hacia abajo.
  uva: (
    <>
      {[
        [36, 50],
        [60, 46],
        [84, 50],
        [26, 72],
        [48, 70],
        [72, 70],
        [94, 72],
        [37, 92],
        [60, 92],
        [83, 92],
        [48, 112],
        [72, 112],
        [60, 128],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle
            cx={x}
            cy={y}
            r="12"
            fill="#6A55B0"
            stroke="#43357A"
            strokeWidth="2"
          />
          <circle cx={x - 4} cy={y - 4} r="3.5" fill="#B9AAF0" />
        </g>
      ))}
    </>
  ),
  pera: (
    <>
      <path
        d="M60 30c14 0 20 12 21 26 1 12 9 18 17 32 10 20-6 42-38 42S12 108 22 88c8-14 16-20 17-32 1-14 7-26 21-26Z"
        fill="#D6C64A"
      />
      <path
        d="M81 56c1 12 9 18 17 32 10 20-6 42-38 42 26-8 34-30 26-50-6-14-9-22-9-34 0-6-1-12-3-16 4 6 7 16 7 26Z"
        fill="#B3A130"
      />
      <ellipse
        cx="40"
        cy="92"
        rx="7"
        ry="15"
        fill="#F2E79A"
        transform="rotate(16 40 92)"
      />
    </>
  ),
  // Claudia: ciruela redonda con su surco.
  claudia: (
    <>
      <circle cx="60" cy="80" r="48" fill="#B23A6E" />
      <path
        d="M60 32c26 0 48 22 48 48s-22 48-48 48c20-12 30-30 30-48S80 44 60 32Z"
        fill="#8C2454"
      />
      <path
        d="M62 34c-10 14-12 30-8 48s4 30-2 44"
        stroke="#8C2454"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <ellipse
        cx="36"
        cy="66"
        rx="7"
        ry="14"
        fill="#E58FB4"
        transform="rotate(18 36 66)"
      />
    </>
  ),
};

export function FrutaArte({
  fruta,
  className,
  width,
  height,
}: {
  fruta: Fruta;
  className?: string;
  /** Solo para las imágenes de vista previa (next/og necesita tamaño fijo). */
  width?: number;
  height?: number;
}) {
  return (
    <svg
      viewBox="0 0 120 134"
      className={className}
      width={width}
      height={height}
      aria-hidden="true"
    >
      <path
        d="M60 0v30"
        stroke="#5B3A29"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {arte[fruta]}
      {hoja}
    </svg>
  );
}
