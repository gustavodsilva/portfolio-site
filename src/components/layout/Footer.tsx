import { siteConfig } from '../../data/config'

const links = [
  { label: 'Início', href: '#inicio' },
  { label: 'Soluções', href: '#solucoes' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Contato', href: '#contato' },
]

export default function Footer() {
  return (
    <footer className="border-t border-line bg-cloud">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-bold text-ink">{siteConfig.name}</p>
          <p className="mt-1 text-sm text-graphite">Sistemas personalizados para pequenos negócios.</p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-graphite hover:text-ink">
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="border-t border-line px-5 py-5 sm:px-8">
        <p className="mx-auto max-w-6xl text-xs text-mist">
          © {siteConfig.year} {siteConfig.name}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}
