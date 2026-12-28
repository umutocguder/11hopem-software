// Created by 11Hopem
// Copyright (c) 2026 11Hopem. All rights reserved.
interface Env {
  INBOX: string;
  MAIL: { send(mail: { from: { email: string; name: string }; to: string; replyTo?: string; subject: string; text: string }): Promise<unknown> };
  LIMIT: { limit(by: { key: string }): Promise<{ success: boolean }> };
}

const LENGTHS = { name: 80, company: 80, reach: 120, need: 120, message: 1000 };
const reply = (status: number, text: string) => new Response(text, { status, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method !== 'POST') return reply(405, 'POST only');
    if (request.headers.get('origin') !== new URL(request.url).origin) return reply(403, 'Wrong origin');
    if (!(Number(request.headers.get('content-length') ?? NaN) <= 20_000)) return reply(413, 'Too long');
    if (!(await env.LIMIT.limit({ key: request.headers.get('cf-connecting-ip') ?? '' })).success) return reply(429, 'Too many messages');

    const form = await request.formData().catch(() => null);
    if (!form) return reply(400, 'Not a form');
    const read = (key: string) => String(form.get(key) ?? '').replaceAll('\r\n', '\n').trim();
    const sent = reply(200, 'Mesajınız ulaştı. / Your message has arrived.');
    if (read('website')) return sent;

    const line = (key: string) => read(key).replace(/\s+/g, ' ');
    const [name, company, reach, need, message] = [line('name'), line('company'), line('reach'), line('need'), read('message')];
    const long = Object.entries({ name, company, reach, need, message }).some(([key, value]) => value.length > LENGTHS[key as keyof typeof LENGTHS]);
    if (long || !name || !reach || !message || !form.get('consent')) return reply(400, 'Missing or too long');

    try {
      await env.MAIL.send({
        from: { email: 'form@11hopem.com', name: '11hopem.com' },
        to: env.INBOX,
        replyTo: /^[\w.+-]+@[\w-]+(\.[\w-]+)+$/.test(reach) ? reach : undefined,
        subject: `Yeni proje talebi: ${name}`,
        text: `Ad: ${name}\nFirma: ${company || '-'}\nTelefon ya da e-posta: ${reach}\nİhtiyaç: ${need || '-'}\n\n${message}\n`,
      });
    } catch (error) {
      console.error('Contact mail failed', (error as { code?: string }).code);
      return reply(502, 'Not sent');
    }
    return sent;
  },
};
