// Para adicionar um novo projeto no futuro, inclua um novo objeto neste array.
// Veja o README.md para instruções detalhadas.

import loginScreenshot from '../assets/screenshots/clinica-login.png'
import homeScreenshot from '../assets/screenshots/clinica-home.png'
import conferenciaScreenshot from '../assets/screenshots/clinica-conferencia.png'

export type Project = {
  id: string
  title: string
  segment: string
  summary: string
  facts: string[]
  before: string
  after: string
  devTime: string
  featured: boolean
  screenshots: { src: string; label: string }[]
}

export const projects: Project[] = [
  {
    id: 'clinica-odontologica',
    title: 'Sistema de gestão para clínica odontológica',
    segment: 'Clínica odontológica · 2 unidades',
    summary:
      'Sistema desenvolvido sob medida para substituir os controles feitos em planilhas, centralizando as informações do processo entre as duas unidades da clínica.',
    facts: [
      'Projeto real para uma clínica odontológica',
      'Duas unidades atendidas pelo mesmo sistema',
      'Objetivo: substituir controles feitos em planilhas',
      'Desenvolvido sob medida conforme a necessidade apresentada pelo cliente',
    ],
    before: 'Controle através de planilhas e processos manuais.',
    after: 'Informações centralizadas em um sistema personalizado.',
    devTime: 'Desenvolvimento inicial: aproximadamente 5 horas',
    featured: true,
    screenshots: [
      { src: homeScreenshot, label: 'Painel inicial' },
      { src: conferenciaScreenshot, label: 'Conferência de pagamentos' },
      { src: loginScreenshot, label: 'Tela de login' },
    ],
  },
]
