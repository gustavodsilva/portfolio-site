// Edite este arquivo para atualizar suas informações de contato e marca.
// Veja o README.md para instruções detalhadas de cada campo.

export const siteConfig = {
  name: 'Gustavo Tiano',
  role: 'Desenvolvedor de sistemas sob medida',
  // Formato internacional, apenas números. Ex: '5511999999999'
  whatsappNumber: '5511945485917',
  email: 'g.sttiano@gmail.com',
  githubUrl: '[LINK_DO_GITHUB]',
  linkedinUrl: '[LINK_DO_LINKEDIN]',
  year: new Date().getFullYear(),
}

export function buildWhatsappLink(message: string): string {
  const encoded = encodeURIComponent(message)
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encoded}`
}
