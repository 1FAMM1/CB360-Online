/*************************************************************************
 * CB360 — envio de e-mail comum a todas as APIs
 * Ficheiro com "_" no início: o Vercel NÃO o publica como API,
 * só serve para ser importado pelas outras.
 *
 * Serviço principal: Brevo (SMTP). Variáveis na Vercel:
 *   BREVO_SMTP_HOST      smtp-relay.brevo.com
 *   BREVO_SMTP_PORT      587
 *   BREVO_SMTP_USER      login SMTP do Brevo (…@smtp-brevo.com)
 *   BREVO_SMTP_PASS      chave SMTP do Brevo (Secret)
 *   BREVO_MAIL_FROM      noreply@cb360.pt   (endereço que aparece como remetente)
 *   BREVO_MAIL_REPLY_TO  suporte@cb360.pt   (para onde vão as respostas; opcional)
 *
 * Reserva: se as variáveis BREVO_ não existirem, ou se o envio falhar,
 * envia pelo Gmail como antes (GMAIL_EMAIL / GMAIL_APP_PASSWORD, ou o par
 * GMAIL_MOBILE_* quando gmail: "mobile"). Assim a MOA/SITOP saem sempre.
 *
 * Uso:
 *   import { sendMail } from "./_cb360mail.js";
 *   await sendMail({ fromName: "SALOC 0805", to, cc, bcc, subject, html, text, attachments });
 *   await sendMail({ fromName: "CB360 Mobile 0805", gmail: "mobile", ... });
 *************************************************************************/
import nodemailer from "nodemailer";

const cleanName = (s) => String(s || "CB360").replace(/["\r\n<>]/g, "").trim() || "CB360";

function brevoTransport() {
  const { BREVO_SMTP_HOST, BREVO_SMTP_PORT, BREVO_SMTP_USER, BREVO_SMTP_PASS, BREVO_MAIL_FROM } = process.env;
  if (!BREVO_SMTP_HOST || !BREVO_SMTP_USER || !BREVO_SMTP_PASS || !BREVO_MAIL_FROM) return null;
  const port = Number(BREVO_SMTP_PORT) || 587;
  return {
    address: BREVO_MAIL_FROM,
    transporter: nodemailer.createTransport({
      host: BREVO_SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: BREVO_SMTP_USER, pass: BREVO_SMTP_PASS },
      /* tempos curtos: se o Brevo não responder, ainda sobra tempo para a reserva (limite Vercel 60 s) */
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 20000,
    }),
  };
}

function gmailTransport(which) {
  const user = which === "mobile" ? process.env.GMAIL_MOBILE_EMAIL : process.env.GMAIL_EMAIL;
  const pass = which === "mobile" ? process.env.GMAIL_MOBILE_APP_PASSWORD : process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) return null;
  return { address: user, transporter: nodemailer.createTransport({ service: "gmail", auth: { user, pass } }) };
}

/**
 * Envia um e-mail. Devolve { via: "brevo" | "gmail" }.
 * Lança erro só se o Brevo E a reserva Gmail falharem.
 */
export async function sendMail({ fromName, gmail = "online", replyTo, ...msg }) {
  const name = cleanName(fromName);
  const reply = replyTo || process.env.BREVO_MAIL_REPLY_TO || undefined;

  const brevo = brevoTransport();
  if (brevo) {
    try {
      await brevo.transporter.sendMail({ ...msg, from: `"${name}" <${brevo.address}>`, replyTo: reply });
      return { via: "brevo" };
    } catch (err) {
      console.error("[CB360 MAIL] Brevo falhou, a usar o Gmail de reserva:", err && err.message);
    }
  }

  const backup = gmailTransport(gmail);
  if (!backup) throw new Error("Nenhum serviço de e-mail configurado.");
  await backup.transporter.sendMail({ ...msg, from: `"${name}" <${backup.address}>`, replyTo: reply });
  return { via: "gmail" };
}
