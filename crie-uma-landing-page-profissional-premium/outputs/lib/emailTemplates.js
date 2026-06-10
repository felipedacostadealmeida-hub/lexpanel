const logoMarkup = `
<svg width="188" height="52" viewBox="0 0 650 180" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="LexPanel">
  <defs>
    <linearGradient id="emailSilver" x1="70" y1="28" x2="610" y2="148" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#FFFFFF"/>
      <stop offset="0.42" stop-color="#DDE2EA"/>
      <stop offset="0.7" stop-color="#F8FAFC"/>
      <stop offset="1" stop-color="#9BA3AF"/>
    </linearGradient>
    <linearGradient id="emailEdge" x1="72" y1="20" x2="165" y2="148" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#F7F9FC"/>
      <stop offset="1" stop-color="#A8B0BB"/>
    </linearGradient>
  </defs>
  <path d="M75 39H103V125H165V150H75V39Z" fill="url(#emailEdge)"/>
  <path d="M111 39H145C178.5 39 200 58.5 200 89.2C200 119.2 178.7 140 145.5 140H111V112.9L143.7 96.7V119.2H146.8C163.4 119.2 173.4 107.5 173.4 89.5C173.4 71.2 163.4 60.1 146.5 60.1H138.3V99.2L111 112.7V39Z" fill="url(#emailSilver)"/>
  <path d="M124 123.8L158.4 106.7L169.1 127.5L124 150V123.8Z" fill="#F8FAFC"/>
  <text x="240" y="121" fill="url(#emailSilver)" font-family="Arial, Helvetica, sans-serif" font-size="78" font-weight="760" letter-spacing="0">LexPanel</text>
</svg>`;

export function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export function leadNotificationEmail(lead, submittedAt) {
  const rows = [
    ["Nome", lead.fullName],
    ["E-mail", lead.email],
    ["WhatsApp", lead.whatsapp],
    ["Escritório", lead.firmName],
    ["Cidade/Estado", lead.cityState],
    ["Possui site?", lead.hasWebsite],
    ["Principal dificuldade", lead.mainDifficulty],
    ["Data/hora do envio", submittedAt]
  ];

  return baseEmailShell(`
    <p class="eyebrow">Novo lead interessado no LexPanel</p>
    <h1>Novo contato recebido pela landing page.</h1>
    <table role="presentation" cellspacing="0" cellpadding="0">
      ${rows.map(([label, value]) => `
        <tr>
          <td class="label">${escapeHtml(label)}</td>
          <td>${escapeHtml(value)}</td>
        </tr>
      `).join("")}
    </table>
    <div class="message">
      <strong>Mensagem</strong>
      <p>${escapeHtml(lead.message).replace(/\n/g, "<br />")}</p>
    </div>
  `);
}

export function visitorConfirmationEmail(name) {
  return baseEmailShell(`
    <p class="eyebrow">Recebemos seu contato</p>
    <h1>Olá, ${escapeHtml(name)}.</h1>
    <p>Recebemos seu contato e agradecemos o interesse no LexPanel.</p>
    <p>Nossa proposta é ajudar escritórios de advocacia a modernizar a organização de clientes, atendimento e acompanhamento de casos em uma experiência mais simples, profissional e eficiente.</p>
    <p>Em breve entraremos em contato para entender melhor a realidade do seu escritório e apresentar a solução.</p>
    <p class="signature">Atenciosamente,<br />Equipe LexPanel</p>
  `);
}

export function leadNotificationText(lead, submittedAt) {
  return [
    "Novo lead interessado no LexPanel",
    "",
    `Nome: ${lead.fullName}`,
    `E-mail: ${lead.email}`,
    `WhatsApp: ${lead.whatsapp}`,
    `Escritório: ${lead.firmName}`,
    `Cidade/Estado: ${lead.cityState}`,
    `Possui site?: ${lead.hasWebsite}`,
    `Principal dificuldade: ${lead.mainDifficulty}`,
    `Data/hora do envio: ${submittedAt}`,
    "",
    "Mensagem:",
    lead.message
  ].join("\n");
}

export function visitorConfirmationText(name) {
  return [
    `Olá, ${name}.`,
    "",
    "Recebemos seu contato e agradecemos o interesse no LexPanel.",
    "",
    "Nossa proposta é ajudar escritórios de advocacia a modernizar a organização de clientes, atendimento e acompanhamento de casos em uma experiência mais simples, profissional e eficiente.",
    "",
    "Em breve entraremos em contato para entender melhor a realidade do seu escritório e apresentar a solução.",
    "",
    "Atenciosamente,",
    "Equipe LexPanel",
    "",
    "LexPanel",
    "Modernização digital para escritórios de advocacia."
  ].join("\n");
}

function baseEmailShell(content) {
  return `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      body {
        margin: 0;
        background: #f4f6fb;
        color: #111827;
        font-family: Arial, Helvetica, sans-serif;
      }
      .outer {
        padding: 40px 18px;
        background:
          radial-gradient(circle at 20% 0%, rgba(29, 78, 216, 0.12), transparent 34%),
          linear-gradient(180deg, #f9fafc 0%, #edf1f7 100%);
      }
      .card {
        max-width: 680px;
        margin: 0 auto;
        border: 1px solid #e3e8f0;
        border-radius: 18px;
        background: #ffffff;
        overflow: hidden;
        box-shadow: 0 28px 80px rgba(15, 23, 42, 0.12);
      }
      .header {
        padding: 28px 30px;
        background: linear-gradient(135deg, #050608, #111827 58%, #172554);
      }
      .content {
        padding: 32px 30px 28px;
      }
      .eyebrow {
        margin: 0 0 14px;
        color: #1d4ed8;
        font-size: 12px;
        font-weight: 800;
        letter-spacing: .08em;
        text-transform: uppercase;
      }
      h1 {
        margin: 0 0 18px;
        color: #0f172a;
        font-size: 28px;
        line-height: 1.15;
      }
      p {
        margin: 0 0 16px;
        color: #475569;
        font-size: 16px;
        line-height: 1.65;
      }
      table {
        width: 100%;
        margin: 18px 0 22px;
        border-collapse: collapse;
        border: 1px solid #e5eaf2;
        border-radius: 12px;
        overflow: hidden;
      }
      td {
        padding: 13px 14px;
        border-bottom: 1px solid #e5eaf2;
        color: #334155;
        font-size: 14px;
        vertical-align: top;
      }
      tr:last-child td {
        border-bottom: 0;
      }
      .label {
        width: 190px;
        color: #64748b;
        font-weight: 800;
        background: #f8fafc;
      }
      .message {
        padding: 18px;
        border: 1px solid #e5eaf2;
        border-radius: 12px;
        background: #f8fafc;
      }
      .message strong {
        display: block;
        margin-bottom: 8px;
        color: #0f172a;
      }
      .message p,
      .signature {
        margin-bottom: 0;
      }
      .footer {
        padding: 22px 30px 28px;
        border-top: 1px solid #eef2f7;
        color: #64748b;
        font-size: 13px;
        line-height: 1.55;
      }
      .footer strong {
        display: block;
        color: #0f172a;
        font-size: 14px;
      }
    </style>
  </head>
  <body>
    <div class="outer">
      <div class="card">
        <div class="header">${logoMarkup}</div>
        <div class="content">${content}</div>
        <div class="footer">
          <strong>LexPanel</strong>
          Modernização digital para escritórios de advocacia.
        </div>
      </div>
    </div>
  </body>
</html>`;
}
