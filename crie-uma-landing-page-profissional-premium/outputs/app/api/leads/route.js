import { NextResponse } from "next/server";
import { Resend } from "resend";
import { difficultyOptions, websiteOptions } from "../../../lib/leadOptions";
import {
  leadNotificationEmail,
  leadNotificationText,
  visitorConfirmationEmail,
  visitorConfirmationText
} from "../../../lib/emailTemplates";

export const runtime = "nodejs";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 5;
const attempts = globalThis.__lexpanelLeadAttempts || new Map();
globalThis.__lexpanelLeadAttempts = attempts;

function json(data, status = 200) {
  return NextResponse.json(data, { status });
}

function getIp(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
}

function rateLimited(ip) {
  const now = Date.now();
  const current = attempts.get(ip) || [];
  const recent = current.filter((time) => now - time < WINDOW_MS);
  recent.push(now);
  attempts.set(ip, recent);
  return recent.length > MAX_ATTEMPTS;
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value || "");
}

function isPhone(value) {
  const digits = String(value || "").replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

function clean(value) {
  return String(value || "").trim().slice(0, 3000);
}

function validateLead(body) {
  const lead = {
    fullName: clean(body.fullName),
    email: clean(body.email).toLowerCase(),
    whatsapp: clean(body.whatsapp),
    firmName: clean(body.firmName),
    cityState: clean(body.cityState),
    hasWebsite: clean(body.hasWebsite),
    mainDifficulty: clean(body.mainDifficulty),
    message: clean(body.message)
  };

  const errors = {};

  if (lead.fullName.length < 3) errors.fullName = "Informe seu nome completo.";
  if (!isEmail(lead.email)) errors.email = "Informe um e-mail válido.";
  if (!isPhone(lead.whatsapp)) errors.whatsapp = "Informe um WhatsApp válido com DDD.";
  if (lead.firmName.length < 2) errors.firmName = "Informe o nome do escritório.";
  if (lead.cityState.length < 3) errors.cityState = "Informe cidade e estado.";
  if (!websiteOptions.includes(lead.hasWebsite)) errors.hasWebsite = "Selecione uma opção.";
  if (!difficultyOptions.includes(lead.mainDifficulty)) errors.mainDifficulty = "Selecione a principal dificuldade.";
  if (lead.message.length < 8) errors.message = "Escreva uma mensagem com um pouco mais de contexto.";

  return { lead, errors };
}

export async function POST(request) {
  let body;

  try {
    body = await request.json();
  } catch {
    return json({ ok: false, message: "Requisição inválida." }, 400);
  }

  if (clean(body.website)) {
    return json({ ok: true, message: "Contato enviado com sucesso." });
  }

  const startedAt = Number(body.startedAt);
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < 1200) {
    return json({ ok: false, message: "Aguarde alguns instantes antes de enviar o formulário." }, 429);
  }

  const ip = getIp(request);
  if (rateLimited(ip)) {
    return json({ ok: false, message: "Muitas tentativas em pouco tempo. Tente novamente em alguns minutos." }, 429);
  }

  const { lead, errors } = validateLead(body);
  if (Object.keys(errors).length > 0) {
    return json({ ok: false, message: "Revise os campos destacados.", errors }, 422);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const receiver = process.env.CONTACT_RECEIVER_EMAIL;
  const from = process.env.RESEND_FROM_EMAIL || "LexPanel <onboarding@resend.dev>";

  if (!apiKey || !receiver) {
    return json({ ok: false, message: "Serviço de e-mail não configurado." }, 500);
  }

  const resend = new Resend(apiKey);
  const submittedAt = new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "America/Sao_Paulo"
  }).format(new Date());

  try {
    await resend.emails.send({
      from,
      to: receiver,
      replyTo: lead.email,
      subject: "Novo lead interessado no LexPanel",
      html: leadNotificationEmail(lead, submittedAt),
      text: leadNotificationText(lead, submittedAt)
    });

    await resend.emails.send({
      from,
      to: lead.email,
      subject: "Recebemos seu contato — LexPanel",
      html: visitorConfirmationEmail(lead.fullName),
      text: visitorConfirmationText(lead.fullName)
    });

    return json({ ok: true, message: "Contato enviado com sucesso." });
  } catch (error) {
    console.error("LexPanel lead email error", error);
    return json({ ok: false, message: "Não foi possível enviar o contato agora. Tente novamente em instantes." }, 502);
  }
}
