import Card from '../ui/Card'
import SectionHeading from '../ui/SectionHeading'

const differentiators = [
  { title: 'Feito para o seu processo', description: 'O sistema é pensado de acordo com a forma como sua empresa trabalha.' },
  { title: 'Simples de usar', description: 'Sem funcionalidades desnecessárias que complicam o dia a dia.' },
  { title: 'Evolui com o negócio', description: 'O sistema pode receber novas funcionalidades conforme sua empresa cresce.' },
  { title: 'Atendimento direto', description: 'Você conversa diretamente com quem desenvolve e mantém o sistema.' },
]

export default function Differentiators() {
  return (
    <section className="border-t border-line bg-cloud py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading title="Por que desenvolver um sistema sob medida?" />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {differentiators.map((item) => (
            <Card key={item.title} className="bg-paper">
              <h3 className="font-display text-base font-semibold">{item.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-graphite">{item.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
