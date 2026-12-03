// Sends contact form messages by email – no backend needed.
// Default: FormSubmit (free). The first message sends an "Activate form" email to
// this address; click it once and every message after that arrives in the inbox.
// To use Formspree instead, set VITE_CONTACT_ENDPOINT=https://formspree.io/f/your-id in .env
export const CONTACT_ENDPOINT =
  import.meta.env.VITE_CONTACT_ENDPOINT || 'https://formsubmit.co/ajax/aanchaldadwani5@gmail.com'

export async function sendMessage(fields) {
  let res
  try {
    res = await fetch(CONTACT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        ...fields,
        _subject: `New Flowpilot message: ${fields.topic}`,
        _replyto: fields.email,
        _template: 'table',
        _captcha: 'false',
      }),
    })
  } catch {
    throw new Error('Could not send your message. Check your connection and try again.')
  }
  const data = await res.json().catch(() => ({}))
  // FormSubmit answers {success: "true"}; Formspree answers {ok: true}
  if (!res.ok || data.success === 'false' || data.success === false) {
    throw new Error('Your message could not be sent right now. Please email hello@flowpilot.app instead.')
  }
  return data
}
