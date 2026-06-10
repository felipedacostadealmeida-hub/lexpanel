import DashboardMockup from "../components/DashboardMockup";
import Header from "../components/Header";
import LeadForm from "../components/LeadForm";

const problemCards = [
  ["Excesso de mensagens no WhatsApp", "Conversas importantes se misturam com cobranças, arquivos e dúvidas repetidas."],
  ["Falta de organização", "Clientes, casos e prazos ficam distribuídos em ferramentas que não conversam entre si."],
  ["Clientes cobrando andamento", "Sem uma visão clara, o escritório precisa responder status manualmente o tempo todo."],
  ["Informações espalhadas", "Documentos, contatos, observações e histórico de atendimento ficam difíceis de recuperar."],
  ["Tarefas sem controle", "Atividades internas dependem de memória, mensagens soltas e acompanhamento manual."],
  ["Atendimento pouco profissional", "A experiência do cliente perde consistência quando cada informação está em um lugar."]
];

const benefits = [
  ["Reduza mensagens repetitivas", "Tenha status, histórico e próximos passos disponíveis em uma visão clara."],
  ["Organize tudo em um único lugar", "Clientes, casos, documentos, tarefas e atendimento conectados."],
  ["Melhore a experiência do cliente", "Transparência e previsibilidade sem perder a sobriedade do atendimento jurídico."],
  ["Ganhe produtividade", "Menos procura por informações e mais tempo dedicado ao trabalho estratégico."],
  ["Mais controle operacional", "Prioridades, responsáveis e pendências visíveis para toda a rotina do escritório."],
  ["Mais profissionalismo", "Uma presença digital coerente com o nível de confiança que o cliente espera."]
];

const features = [
  ["Cadastro de clientes", "Dados, contatos e contexto em uma única ficha."],
  ["Gestão de casos", "Organização por etapa, responsável e prioridade."],
  ["Status de andamento", "Visibilidade clara para equipe e cliente."],
  ["Tarefas internas", "Rotina operacional com controle e previsibilidade."],
  ["Documentos", "Arquivos vinculados ao cliente e ao caso."],
  ["Portal do cliente", "Acompanhamento mais transparente e profissional."],
  ["Histórico de atendimento", "Registro de interações sem ruído."],
  ["Painel administrativo", "Visão executiva para decisões melhores."]
];

const audiences = [
  "Advogados autônomos",
  "Escritórios pequenos",
  "Escritórios familiares",
  "Advogados em início de carreira",
  "Escritórios que desejam modernizar o atendimento"
];

export default function HomePage() {
  return (
    <div className="page-shell">
      <Header />

      <main>
        <section className="hero section" id="inicio">
          <div className="container hero-grid">
            <div className="hero-content reveal is-visible">
              <span className="eyebrow">Modernização digital para escritórios de advocacia.</span>
              <h1>Modernize seu escritório de advocacia.</h1>
              <p className="hero-copy">
                Organize clientes, atendimento, tarefas e acompanhamento de casos em um único ambiente simples,
                moderno e profissional.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#contato">Solicitar demonstração <span className="arrow">→</span></a>
                <a className="btn btn-secondary" href="#contato">Conhecer solução</a>
              </div>
              <div className="trust-row" aria-label="Destaques da plataforma">
                <div className="trust-item"><strong>Clientes</strong><span>organizados por relacionamento</span></div>
                <div className="trust-item"><strong>Casos</strong><span>com andamento visível</span></div>
                <div className="trust-item"><strong>Atendimento</strong><span>com histórico e contexto</span></div>
              </div>
            </div>
            <DashboardMockup />
          </div>
        </section>

        <section className="section" id="problema">
          <div className="container">
            <SectionHeading
              label="Problema"
              title="Seu escritório ainda depende de WhatsApp, planilhas e informações espalhadas?"
              text="Muitos escritórios perdem tempo diariamente procurando informações, respondendo mensagens repetitivas e tentando organizar clientes, documentos e prazos em ferramentas desconectadas."
            />
            <div className="card-grid">
              {problemCards.map(([title, text], index) => (
                <InfoCard key={title} title={title} text={text} index={index} />
              ))}
            </div>
          </div>
        </section>

        <section className="section solution-band" id="solucao">
          <div className="container">
            <SectionHeading
              label="Solução"
              title="Uma forma mais moderna de organizar a rotina jurídica."
              text="O LexPanel centraliza clientes, casos, tarefas e acompanhamento em uma experiência simples para o escritório e transparente para o cliente."
            />
            <div className="solution-showcase">
              <div className="feature-list">
                {features.map(([title, text], index) => (
                  <div className="feature-row" key={title}>
                    <span className="index">{String(index + 1).padStart(2, "0")}</span>
                    <div><strong>{title}</strong><span>{text}</span></div>
                  </div>
                ))}
              </div>
              <ProductMockup />
            </div>
          </div>
        </section>

        <section className="section" id="beneficios">
          <div className="container">
            <SectionHeading
              label="Benefícios"
              title="Mais organização, menos ruído e uma experiência mais profissional."
              text="O LexPanel ajuda o escritório a reduzir retrabalho, responder melhor e operar com a clareza esperada de uma empresa moderna."
            />
            <div className="card-grid">
              {benefits.map(([title, text], index) => (
                <InfoCard key={title} title={title} text={text} index={index} />
              ))}
            </div>
          </div>
        </section>

        <section className="section compact" id="para-quem">
          <div className="container audience-grid">
            <div className="audience-panel">
              <span className="section-label">Para quem é</span>
              <h2>Criado para escritórios que querem crescer com organização.</h2>
              <p>
                Ideal para operações jurídicas que querem trocar improviso por um processo mais claro, moderno e
                escalável, sem complexidade desnecessária.
              </p>
            </div>
            <div className="audience-list">
              {audiences.map((item) => <div className="audience-item" key={item}>{item}</div>)}
            </div>
          </div>
        </section>

        <section className="section compact institutional-cta">
          <div className="container">
            <div className="institutional-inner">
              <div>
                <span className="section-label">Operação jurídica</span>
                <h2>Modernize a operação do seu escritório jurídico.</h2>
                <p>
                  O LexPanel foi criado para escritórios que desejam mais organização, produtividade e
                  profissionalismo na gestão de clientes, atendimento e processos.
                </p>
              </div>
              <a className="btn btn-primary" href="#contato">Solicitar demonstração <span className="arrow">→</span></a>
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contato">
          <div className="container contact-grid">
            <div className="contact-copy">
              <img src="/assets/lexpanel-logo.svg" alt="LexPanel" width="650" height="180" />
              <span className="section-label">Entre em contato</span>
              <h2>Entre em contato</h2>
              <p>
                Descubra como o LexPanel pode modernizar a organização e o atendimento do seu escritório.
              </p>
              <div className="contact-points">
                <span>Diagnóstico consultivo</span>
                <span>Apresentação objetiva da plataforma</span>
                <span>Próximos passos claros para modernização</span>
              </div>
            </div>
            <div className="form-card">
              <LeadForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <img src="/assets/lexpanel-logo.svg" alt="LexPanel" width="650" height="180" />
            <p>Plataforma premium para modernização da advocacia.</p>
          </div>
          <a className="btn btn-secondary" href="#contato">Solicitar demonstração</a>
        </div>
      </footer>
    </div>
  );
}

function SectionHeading({ label, title, text }) {
  return (
    <div className="section-heading">
      <div>
        <span className="section-label">{label}</span>
        <h2>{title}</h2>
      </div>
      <p>{text}</p>
    </div>
  );
}

function InfoCard({ title, text, index }) {
  return (
    <article className="info-card">
      <span className="icon-box" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

function ProductMockup() {
  return (
    <div className="product-ui" aria-label="Mockup das funcionalidades do LexPanel">
      <div className="product-grid">
        <div className="product-head">
          <div>
            <strong>Operação jurídica centralizada</strong>
            <span>Clientes, casos, documentos e atendimento conectados.</span>
          </div>
          <span className="product-tag">LexPanel OS</span>
        </div>
        <div className="kanban">
          {["Cadastro", "Andamento", "Portal"].map((column) => (
            <div className="kanban-column" key={column}>
              <h3>{column}</h3>
              <div className="mini-ticket"><strong>Cliente atualizado</strong><span /></div>
              <div className="mini-ticket"><strong>Próxima ação</strong><span /></div>
            </div>
          ))}
        </div>
        <div className="client-view">
          <div className="panel-title">Ficha do cliente <span>completa</span></div>
          <div className="client-avatar-row"><span className="avatar" /><div className="client-lines"><span /><span /></div></div>
          <div className="client-avatar-row"><span className="avatar" /><div className="client-lines"><span /><span /></div></div>
        </div>
        <div className="document-view">
          <div className="panel-title">Documentos <span>vinculados</span></div>
          <div className="doc-list"><span /><span /><span /></div>
        </div>
      </div>
    </div>
  );
}
