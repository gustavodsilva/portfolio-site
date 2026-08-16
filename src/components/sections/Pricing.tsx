import Card from '../ui/Card'
import SectionHeading from '../ui/SectionHeading'

const plans = [
  {
    title: 'Desenvolvimento',
    price: 'R$ 230',
    unit: 'por diária de desenvolvimento',
    description: 'Projetos e novas funcionalidades são desenvolvidos conforme a necessidade, com cobrança baseada no tempo de desenvolvimento.',
  },
  {
    title: 'Manutenção',
    price: 'R$ 150',
    unit: 'por mês',
    description: 'Manutenção, correções, suporte e pequenos ajustes pontuais.',
  },
  {
    title: 'Novas funcionalidades',
    price: 'R$ 230',
    unit: 'por diária',
    description: 'Funcionalidades maiores ou alterações que demandem desenvolvimento adicional são orçadas conforme a necessidade.',
  },
]

export default function Pricing() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="Investimento" title="Um modelo simples e transparente" />

        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {plans.map((plan) => (
            <Card key={plan.title}>
              <h3 className="font-display text-base font-semibold text-graphite">{plan.title}</h3>
              <p className="mt-3 font-display text-3xl font-bold text-ink">
                {plan.price}
                <span className="ml-1 text-sm font-medium text-mist">{plan.unit}</span>
              </p>
              <p className="mt-4 text-sm leading-relaxed text-graphite">{plan.description}</p>
            </Card>
          ))}
        </div>

        <p className="mt-8 max-w-2xl text-sm text-mist">
          Cada projeto é diferente. Antes do desenvolvimento, alinhamos o que será necessário e o investimento
          estimado.
        </p>
      </div>
    </section>
  )
}
