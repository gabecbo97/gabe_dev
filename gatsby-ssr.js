import React from "react"

export const onRenderBody = ({ setHeadComponents }) => {
  setHeadComponents([
    <link
      key="preconnect-fonts"
      rel="preconnect"
      href="https://fonts.googleapis.com"
    />,
    <link
      key="preconnect-fonts-static"
      rel="preconnect"
      href="https://fonts.gstatic.com"
      crossOrigin="anonymous"
    />,
    // Inter com o eixo óptico (opsz 14..32). O Framer usa "Inter Display",
    // que é o corte óptico grande do Inter v4 — no Google Fonts isso vem
    // pelo eixo opsz, não como família separada. opsz 32 ≈ Inter Display.
    // Instrument Serif segue carregada (usada só no destaque itálico de 24px).
    <link
      key="google-fonts"
      rel="stylesheet"
      href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,300..700;1,14..32,300..700&family=Instrument+Serif:ital@0;1&display=swap"
    />,
  ])
}
