import Card from '../ui/Card'
import SectionHeading from '../ui/SectionHeading'
import { solutions } from '../../data/solutions'
import { useReveal } from '../ui/useReveal'

export default function SolutionsSection() {
  const { ref, visible } = useReveal<HTMLDivElement>()

  return (
    <section id="solucoes" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="O que eu posso desenvolver"
          title="Soluções feitas para o seu negócio"
          subtitle="Você explica como trabalha. Eu transformo o processo em um sistema."
        />

        <div ref={ref} className={`mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 ${visible ? 'reveal' : 'opacity-0'}`}>
          {solutions.map((solution) => (
            <Card key={solution.title}>
              <h3 className="font-display text-base font-semibold">{solution.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-graphite">{solution.description}</p>
            </Card>
          ))}
        </div>

        <p className="mt-10 text-sm text-mist">
          Estes são exemplos de soluções que podem ser desenvolvidas conforme a necessidade do seu negócio.
        </p>
      </div>
    </section>
  )
}
