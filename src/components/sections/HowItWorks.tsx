import SectionHeading from '../ui/SectionHeading'

const steps = [
  { number: '01', title: 'Conversamos', description: 'Você me explica como funciona o seu negócio e quais problemas precisa resolver.' },
  { number: '02', title: 'Entendemos o processo', description: 'Identificamos o que pode ser automatizado e definimos o que o sistema precisa fazer.' },
  { number: '03', title: 'Desenvolvemos', description: 'O sistema é desenvolvido de acordo com as necessidades definidas.' },
  { number: '04', title: 'Entregamos e ajustamos', description: 'Você começa a utilizar o sistema e podemos realizar ajustes e melhorias conforme necessário.' },
]

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="border-t border-line bg-cloud py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="Processo" title="Como funciona" />

        <div className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-line lg:block" aria-hidden="true" />

          {steps.map((step) => (
            <div key={step.number} className="relative">
              <span className="font-mono text-xs font-semibold text-accent">{step.number}</span>
              <div className="relative z-10 mt-3 mb-4 h-3 w-3 rounded-full border-2 border-accent bg-paper" />
              <h3 className="font-display text-base font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-graphite">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
