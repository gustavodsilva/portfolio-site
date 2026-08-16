import Card from '../ui/Card'
import SectionHeading from '../ui/SectionHeading'
import { businessExamples } from '../../data/businesses'

export default function ExampleBusinesses() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading title="Seu negócio pode ser o próximo" />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {businessExamples.map((biz) => (
            <Card key={biz.name} className="flex items-start gap-4">
              <span className="text-3xl leading-none" aria-hidden="true">
                {biz.icon}
              </span>
              <div>
                <h3 className="font-display text-base font-semibold">{biz.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-graphite">{biz.description}</p>
              </div>
            </Card>
          ))}
        </div>

        <p className="mt-10 text-sm text-mist">
          Estes são exemplos de projetos possíveis, não sistemas já desenvolvidos.
        </p>
      </div>
    </section>
  )
}
