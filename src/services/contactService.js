// Secure email delivery for the contact form.
//
// Two providers are supported — neither requires a real secret in the frontend:
//  1. EmailJS  — used when VITE_EMAILJS_SERVICE_ID / VITE_EMAILJS_TEMPLATE_ID /
//                VITE_EMAILJS_PUBLIC_KEY are configured. The EmailJS public key is
//                designed to be client-side; the secret credentials stay in the
//                EmailJS account and never touch this codebase.
//  2. FormSubmit — automatic fallback when EmailJS env vars are absent. Requires no
//                key at all; the first submission triggers a one-time activation
//                link sent to the destination inbox.

const DESTINATION_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || 'elqadisalma1@gmail.com'

const emailJs = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || '',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '',
}

const EMAILJS_ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send'

const emailJsConfigured = Boolean(emailJs.serviceId && emailJs.templateId && emailJs.publicKey)

export function isContactServiceConfigured() {
  return emailJsConfigured || Boolean(DESTINATION_EMAIL)
}

export function sendContactMessage({ name, email, subject, message }) {
  if (emailJsConfigured) {
    return sendViaEmailJs({ name, email, subject, message })
  }
  return sendViaFormSubmit({ name, email, subject, message })
}

async function sendViaEmailJs({ name, email, subject, message }) {
  const response = await fetch(EMAILJS_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      service_id: emailJs.serviceId,
      template_id: emailJs.templateId,
      user_id: emailJs.publicKey,
      template_params: {
        from_name: name,
        reply_to: email,
        subject,
        message,
        to_email: DESTINATION_EMAIL,
      },
    }),
  })

  if (!response.ok) {
    const detail = await response.text().catch(() => '')
    throw new Error(detail || `EmailJS error ${response.status}`)
  }
  return response.json()
}

async function sendViaFormSubmit({ name, email, subject, message }) {
  const response = await fetch(
    `https://formsubmit.co/ajax/${encodeURIComponent(DESTINATION_EMAIL)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name,
        email,
        subject,
        message,
        _subject: `Portfolio message from ${name}`,
        _template: 'table',
      }),
    },
  )

  if (!response.ok) {
    const detail = await response.text().catch(() => '')
    throw new Error(detail || `FormSubmit error ${response.status}`)
  }
  return response.json()
}