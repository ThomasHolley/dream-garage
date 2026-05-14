import emailjs from '@emailjs/browser'

const SERVICE_ID = 'service_d535tcm'
const TEMPLATE_ID = 'template_xnquj7z'
const PUBLIC_KEY = '_--4tfSAHakMrc2-Q'

export function sendDreamCarEmail(data: {
  brand: string
  model: string
  year?: string
  message?: string
}) {
  return emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    {
      brand: data.brand,
      model: data.model,
      year: data.year,
      message: data.message
    },
    PUBLIC_KEY
  )
}