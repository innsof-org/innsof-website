import 'server-only';

type Email = {
  to: string | undefined;
  subject: string;
  text: string;
  replyTo: string;
  attachments?: { filename: string; content: string }[];
};

/** Sends plain text through Resend, so nothing a visitor types can run as HTML. Returns false if it wasn't accepted. */
export async function sendEmail({ to, subject, text, replyTo, attachments }: Email) {
  const { RESEND_API_KEY, ENQUIRIES_FROM } = process.env;
  if (!RESEND_API_KEY || !ENQUIRIES_FROM || !to) {
    console.error('Enquiry not sent: set RESEND_API_KEY, ENQUIRIES_FROM and ENQUIRIES_TO.');
    return false;
  }
  try {
    const response = await fetch(process.env.RESEND_API_URL ?? 'https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: ENQUIRIES_FROM,
        to: to.split(',').map((address) => address.trim()),
        reply_to: replyTo,
        subject,
        text,
        attachments,
      }),
      signal: AbortSignal.timeout(20_000),
    });
    if (!response.ok) console.error(`Enquiry not sent: the email service answered ${response.status}.`);
    return response.ok;
  } catch (error) {
    console.error('Enquiry not sent: the email service could not be reached.', (error as Error).name);
    return false;
  }
}
