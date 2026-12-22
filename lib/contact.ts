import type { ContactPayload } from '@/lib/schemas';

export type SubmitOutcome = 'sent' | 'limited' | 'failed';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const JSON_HEADERS = { 'Content-Type': 'application/json', Accept: 'application/json' };

/** 502: Web3Forms rechazó el envío desde el servidor. 503: falta WEB3FORMS_KEY. En ambos no se envió nada. */
const NOT_DELIVERED = new Set([502, 503]);

/** Envío directo con la clave pública de Web3Forms, pensada para usarse en el navegador. */
async function sendFromBrowser(payload: ContactPayload): Promise<SubmitOutcome> {
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
  if (!accessKey) {
    console.error('[contact] NEXT_PUBLIC_WEB3FORMS_KEY is not configured.');
    return 'failed';
  }

  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: 'POST',
    headers: JSON_HEADERS,
    body: JSON.stringify({
      access_key: accessKey,
      name: payload.name,
      email: payload.email,
      replyto: payload.email,
      subject: `[Portfolio] ${payload.subject}`,
      message: payload.message,
      botcheck: payload.website ?? '',
    }),
  });
  const result = (await response.json().catch(() => ({}))) as { success?: boolean };

  if (response.ok && result.success) return 'sent';
  console.error('[contact] Web3Forms rejected the message:', response.status);
  return 'failed';
}

/**
 * Envía por la ruta /api/contact, que valida, limita la frecuencia y filtra bots.
 * El plan gratuito de Web3Forms rechaza los envíos desde un servidor (403), así que si la ruta
 * responde que no pudo entregarlo, el mensaje ya validado sale desde el navegador.
 */
export async function submitContact(payload: ContactPayload): Promise<SubmitOutcome> {
  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: JSON_HEADERS,
      body: JSON.stringify(payload),
    });

    if (response.ok) return 'sent';
    if (response.status === 429) return 'limited';
    if (NOT_DELIVERED.has(response.status)) return await sendFromBrowser(payload);
    return 'failed';
  } catch (error) {
    console.error('[contact]', error);
    return 'failed';
  }
}
