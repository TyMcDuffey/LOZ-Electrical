// Cloudflare Pages Function — POST /api/quote
// v1: accept the form, log it, bounce back to /contact/?sent=1.
// TODO(launch): wire to email (MailChannels or Resend) + SMS alert (Twilio) so
// missed-form follow-up matches the missed-call text-back SLA.
export const onRequestPost: PagesFunction = async (context) => {
  try {
    const form = await context.request.formData();
    const lead = {
      name: String(form.get('name') ?? ''),
      phone: String(form.get('phone') ?? ''),
      town: String(form.get('town') ?? ''),
      service: String(form.get('service') ?? ''),
      message: String(form.get('message') ?? ''),
      ts: new Date().toISOString(),
      ua: context.request.headers.get('user-agent') ?? '',
    };
    console.log('LEAD', JSON.stringify(lead));
    // TODO: await sendEmail(lead); await sendSmsAlert(lead);
  } catch (e) {
    console.log('LEAD_PARSE_ERROR', String(e));
  }
  return Response.redirect(new URL('/contact/?sent=1', context.request.url).toString(), 303);
};
