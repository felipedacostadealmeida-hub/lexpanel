# LexPanel Landing Page

Landing page premium da LexPanel com formulário funcional de captação de leads, API route serverless e envio automático de e-mails via Resend.

## Tecnologias

- Next.js com App Router
- API Route serverless em `app/api/leads/route.js`
- Resend para envio de e-mails
- CSS global sem dependências visuais externas

## Instalação

```bash
npm install
```

## Variáveis de ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```bash
RESEND_API_KEY=
CONTACT_RECEIVER_EMAIL=
RESEND_FROM_EMAIL=LexPanel <onboarding@resend.dev>
```

`RESEND_API_KEY`: chave da API criada no painel do Resend.

`CONTACT_RECEIVER_EMAIL`: e-mail interno que receberá os leads enviados pelo formulário.

`RESEND_FROM_EMAIL`: remetente usado pelo Resend. Para produção, configure um domínio verificado no Resend e use um remetente desse domínio.

O e-mail de recebimento não aparece no frontend. Ele é lido apenas no backend pela API route.

## Rodar localmente

```bash
npm run dev
```

Acesse:

```bash
http://localhost:3000
```

## Build de produção

```bash
npm run build
npm run start
```

## Deploy na Vercel

1. Envie este projeto para um repositório Git.
2. Importe o projeto na Vercel.
3. Em `Settings > Environment Variables`, cadastre:
   - `RESEND_API_KEY`
   - `CONTACT_RECEIVER_EMAIL`
   - `RESEND_FROM_EMAIL`
4. Faça o deploy.

## Como o formulário funciona

O formulário envia os dados para:

```bash
POST /api/leads
```

A API valida todos os campos, aplica honeypot invisível, proteção básica anti-spam por IP e envia dois e-mails:

- Notificação interna: assunto `Novo lead interessado no LexPanel`.
- Confirmação para o visitante: assunto `Recebemos seu contato — LexPanel`.

## Campos capturados

- Nome completo
- E-mail
- WhatsApp
- Nome do escritório
- Cidade/Estado
- Se o escritório possui site
- Principal dificuldade atual
- Mensagem
- Data/hora do envio

## Segurança

- A chave do Resend fica apenas em variável de ambiente.
- O e-mail interno fica apenas em variável de ambiente.
- Nenhum segredo é exposto no frontend.
- A validação principal ocorre no backend.
- O honeypot invisível reduz envios automatizados simples.
- O rate limit em memória reduz tentativas repetidas em curto período.
