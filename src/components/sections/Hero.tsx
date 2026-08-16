import Button from '../ui/Button'
import DashboardMockup from '../ui/DashboardMockup'
import { buildWhatsappLink } from '../../data/config'

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-10">
        <div className="reveal">
          <p className="eyebrow mb-5">Desenvolvimento sob medida</p>
          <h1 className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
            Seu negócio ainda depende de planilhas para controlar processos?
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-graphite">
            Eu desenvolvo sistemas personalizados para transformar tarefas manuais em processos mais simples,
            organizados e eficientes.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button
              href={buildWhatsappLink('Olá! Quero conversar sobre um sistema personalizado para o meu negócio.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              Quero meu sistema
            </Button>
            <Button variant="secondary" href="#projetos">
              Ver projetos
            </Button>
          </div>

          <p className="mt-6 text-sm text-mist">Desenvolvimento sob medida para pequenos negócios.</p>
        </div>

        <div className="reveal [animation-delay:150ms]">
          <DashboardMockup />
        </div>
      </div>
    </section>
  )
}
