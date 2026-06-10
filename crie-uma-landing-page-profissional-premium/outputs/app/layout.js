import "./globals.css";

export const metadata = {
  title: "LexPanel | Modernização digital para escritórios de advocacia",
  description:
    "LexPanel centraliza clientes, atendimento, tarefas, documentos e acompanhamento de casos em uma experiência moderna para escritórios de advocacia.",
  openGraph: {
    title: "LexPanel | Modernização digital para escritórios de advocacia",
    description:
      "Organize clientes, atendimento, tarefas e acompanhamento de casos em um ambiente premium, simples e profissional.",
    type: "website"
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
