import profilePhoto from '../../assets/perfil.jpg'

const skills = ['C#', '.NET', 'APIs REST', 'SQL Server', 'Integração de sistemas', 'Sistemas corporativos']

export default function About() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-5 lg:items-center">
          <div className="lg:col-span-2">
            <div className="aspect-square w-full max-w-xs overflow-hidden rounded-card border border-line shadow-card">
              <img
                src={profilePhoto}
                alt="Foto de perfil do desenvolvedor"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow mb-3">Quem está por trás dos projetos</p>
            <p className="text-lg leading-relaxed text-graphite">
              Sou analista de sistemas e desenvolvedor, com experiência em sistemas corporativos, integração de
              sistemas e sustentação de aplicações.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-graphite">
              Além de trabalhar com tecnologia, estou desenvolvendo soluções próprias para ajudar pequenos negócios
              a substituir processos manuais por sistemas mais organizados.
            </p>

            <div className="mt-7 flex flex-wrap gap-2.5">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-line bg-cloud px-3.5 py-1.5 font-mono text-xs text-graphite"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
