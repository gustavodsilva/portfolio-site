import Button from '../ui/Button'
import { buildWhatsappLink } from '../../data/config'

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 sm:py-28">
      <div
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-accent/30 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <h2 className="text-3xl font-bold leading-tight text-paper sm:text-4xl">
          Tem uma planilha que você gostaria de transformar em sistema?
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-paper/70">
          Me conte como funciona seu negócio e o que você gostaria de melhorar. Podemos avaliar juntos a melhor
          solução.
        </p>

        <div className="mt-9">
          <Button
            variant="invert"
            href={buildWhatsappLink('Olá! Tenho uma planilha/processo manual que gostaria de transformar em sistema.')}
            target="_blank"
            rel="noopener noreferrer"
          >
            Falar comigo pelo WhatsApp
          </Button>
        </div>
      </div>
    </section>
  )
}
