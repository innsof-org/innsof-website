import 'server-only';

type Email = { subject: string; text: string; replyTo: string };

/** Sends plain text through Resend, so nothing a visitor types can run as HTML. Returns false if it wasn't accepted. */
export async function sendEmail({ subject, text, replyTo }: Email) {
  const { RESEND_API_KEY, ENQUIRIES_FROM, ENQUIRIES_TO } = process.env;
  if (!RESEND_API_KEY || !ENQUIRIES_FROM || !ENQUIRIES_TO) {
    console.error('Enquiry not sent: set RESEND_API_KEY, ENQUIRIES_FROM and ENQUIRIES_TO.');
    return false;
  }
  try {
    const response = await fetch(process.env.RESEND_API_URL ?? 'https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: ENQUIRIES_FROM,
        to: ENQUIRIES_TO.split(',').map((address) => address.trim()),
        reply_to: replyTo,
        subject,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) console.error(`Enquiry not sent: the email service answered ${response.status}.`);
    return response.ok;
  } catch (error) {
    console.error('Enquiry not sent: the email service could not be reached.', (error as Error).name);
    return false;
  }
}
