import "./src/styles/global.scss"
import "bootstrap/dist/css/bootstrap.min.css"

/* O scroll customizado foi DESLIGADO.
   Motivo: em trackpad de Mac o macOS já envia deltas com inércia própria.
   Interceptar o evento `wheel` e aplicar lerp por cima empilha duas
   suavizações — o resultado é o scroll "duro" e travado.

   Para reativar (e aí vale conferir num mouse de roda, não no trackpad):
     import { initSmoothScroll } from "./src/utils/smoothScroll"
     export const onInitialClientRender = () => initSmoothScroll()

   O arquivo src/utils/smoothScroll.js continua no projeto, sem uso. */
