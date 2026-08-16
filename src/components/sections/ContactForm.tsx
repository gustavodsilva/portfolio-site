import { useState } from 'react'
import type { FormEvent } from 'react'
import SectionHeading from '../ui/SectionHeading'
import { buildWhatsappLink, siteConfig } from '../../data/config'

export default function ContactForm() {
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [businessType, setBusinessType] = useState('')
  const [details, setDetails] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const message = [
      `Olá! Meu nome é ${name || '[nome]'}.`,
      company && `Empresa: ${company}.`,
      businessType && `Tipo de negócio: ${businessType}.`,
      whatsapp && `Meu WhatsApp: ${whatsapp}.`,
      details && `O que eu preciso: ${details}`,
    ]
      .filter(Boolean)
      .join(' ')

    window.open(buildWhatsappLink(message), '_blank', 'noopener,noreferrer')
  }

  const inputClasses =
    'w-full rounded-lg border border-line bg-paper px-4 py-3 text-sm text-ink placeholder:text-mist focus:border-accent focus:outline-none'

  return (
    <section id="contato" className="border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-2xl px-5 sm:px-8">
        <SectionHeading
          align="center"
          eyebrow="Vamos conversar"
          title="Solicite um orçamento"
          subtitle="Preencha os campos abaixo — sua mensagem será enviada diretamente para o meu WhatsApp."
        />

        <form onSubmit={handleSubmit} className="mt-10 space-y-5">
          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-graphite">
              Nome
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputClasses}
              placeholder="Seu nome"
            />
          </div>

          <div>
            <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-graphite">
              Empresa
            </label>
            <input
              id="company"
              name="company"
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className={inputClasses}
              placeholder="Nome da sua empresa"
            />
          </div>

          <div>
            <label htmlFor="whatsapp" className="mb-1.5 block text-sm font-medium text-graphite">
              WhatsApp
            </label>
            <input
              id="whatsapp"
              name="whatsapp"
              type="tel"
              required
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              className={inputClasses}
              placeholder="(00) 00000-0000"
            />
          </div>

          <div>
            <label htmlFor="businessType" className="mb-1.5 block text-sm font-medium text-graphite">
              Tipo de negócio
            </label>
            <input
              id="businessType"
              name="businessType"
              type="text"
              value={businessType}
              onChange={(e) => setBusinessType(e.target.value)}
              className={inputClasses}
              placeholder="Ex: clínica, loja, oficina..."
            />
          </div>

          <div>
            <label htmlFor="details" className="mb-1.5 block text-sm font-medium text-graphite">
              Conte brevemente o que você precisa
            </label>
            <textarea
              id="details"
              name="details"
              rows={4}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              className={inputClasses}
              placeholder="Descreva o processo que você gostaria de transformar em sistema"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-accent"
          >
            Solicitar orçamento
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-mist">
          Prefere e-mail?{' '}
          <a href={`mailto:${siteConfig.email}`} className="font-medium text-graphite underline underline-offset-2 hover:text-ink">
            {siteConfig.email}
          </a>
        </p>
      </div>
    </section>
  )
}
