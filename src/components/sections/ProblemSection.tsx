import Card from '../ui/Card'
import SectionHeading from '../ui/SectionHeading'
import { useReveal } from '../ui/useReveal'

const problems = [
  {
    title: 'Informações espalhadas',
    description: 'Dados importantes ficam divididos entre planilhas, WhatsApp e anotações.',
  },
  {
    title: 'Erros manuais',
    description: 'Processos manuais aumentam a chance de erros e informações duplicadas.',
  },
  {
    title: 'Falta de visão',
    description: 'É difícil visualizar rapidamente o que está acontecendo no negócio.',
  },
  {
    title: 'Tempo perdido',
    description: 'Atividades repetitivas consomem tempo que poderia ser usado no crescimento da empresa.',
  },
]

export default function ProblemSection() {
  const { ref, visible } = useReveal<HTMLDivElement>()

  return (
    <section className="border-t border-line bg-cloud py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading title="Se hoje você controla tudo por planilha, provavelmente já enfrentou isso." />

        <div
          ref={ref}
          className={`mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 ${visible ? 'reveal' : 'opacity-0'}`}
        >
          {problems.map((problem) => (
            <Card key={problem.title} className="bg-paper">
              <h3 className="font-display text-base font-semibold">{problem.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-graphite">{problem.description}</p>
            </Card>
          ))}
        </div>

        <p className="mt-12 text-center font-display text-xl font-semibold text-ink sm:text-2xl">
          É exatamente aí que entra um sistema personalizado.
        </p>
      </div>
    </section>
  )
}
