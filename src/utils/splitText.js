import * as React from "react"

/* =============================================================================
   SplitChars — quebra um texto em <span> por caractere, para animar letra a letra.

   Medido no vídeo do site original (20fps, análise quadro a quadro):
     - cada caractere entra individualmente, da esquerda para a direita
     - stagger entre caracteres ≈ 0.045s
     - a letra vai de cinza claro para a cor final (não é translate, é cor+opacidade)
     - a linha 1 começa em ~0.35s; as linhas 2, 3 e 4 começam juntas em ~1.0s
       e revelam em paralelo, cada uma no seu ritmo

   Não usa o SplitText do GSAP de propósito: aqui o split precisa existir no
   HTML do SSR (Gatsby renderiza estático), senão o texto aparece inteiro antes
   da hidratação e a animação "pula".

   Espaços viram   dentro do span para não colapsarem.
   O texto original fica acessível via aria-label; os spans são aria-hidden.
   ============================================================================= */

export const CHAR_STAGGER = 0.045

export function SplitChars({
  text,
  className,
  charClassName,
  as: Tag = "span",
  registerRef,
  ...rest
}) {
  const chars = React.useMemo(() => Array.from(String(text)), [text])

  return (
    <Tag className={className} aria-label={text} {...rest}>
      {chars.map((ch, i) => (
        <span
          key={`${ch}-${i}`}
          className={charClassName}
          aria-hidden="true"
          ref={registerRef}
          style={{ display: "inline-block", whiteSpace: "pre" }}
        >
          {ch === " " ? " " : ch}
        </span>
      ))}
    </Tag>
  )
}

/* Coletor de refs para passar ao GSAP.
   const { collect, items } = useCharCollector()  →  registerRef={collect} */
export function useCharCollector() {
  const items = React.useRef([])
  const collect = React.useCallback((el) => {
    if (el && !items.current.includes(el)) items.current.push(el)
  }, [])
  const reset = React.useCallback(() => {
    items.current = []
  }, [])
  return { collect, items, reset }
}

export default SplitChars
