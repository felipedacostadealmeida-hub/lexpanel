export default function DashboardMockup() {
  return (
    <div className="dashboard-wrap reveal" aria-label="Mockup premium do dashboard LexPanel">
      <div className="dashboard">
        <div className="dashboard-top">
          <div className="window-controls" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="dash-search" />
          <div className="dash-status">online</div>
        </div>

        <div className="dashboard-body">
          <aside className="dash-sidebar">
            <div className="side-brand"><span className="side-mark">LP</span> LexPanel</div>
            <div className="side-nav">
              <span className="active">Painel</span>
              <span>Clientes</span>
              <span>Casos</span>
              <span>Tarefas</span>
              <span>Atendimento</span>
              <span>Portal</span>
            </div>
            <div className="side-footer">Rotina jurídica centralizada em uma única visão.</div>
          </aside>

          <div className="dash-main">
            <div className="dash-heading">
              <div>
                <h2>Visão do escritório</h2>
                <p>Clientes ativos, prazos e atendimento em tempo real.</p>
              </div>
              <span className="dash-pill">Painel administrativo</span>
            </div>

            <div className="dash-toolbar" aria-label="Filtros do painel">
              <span>Hoje</span>
              <span>Equipe</span>
              <span>Prioridades</span>
              <span>Portal ativo</span>
            </div>

            <div className="metric-grid">
              <div className="metric"><span>Clientes ativos</span><strong>128</strong><small>+18% no mês</small></div>
              <div className="metric"><span>Casos em andamento</span><strong>47</strong><small>12 atualizados</small></div>
              <div className="metric"><span>Tarefas pendentes</span><strong>16</strong><small>prioridade hoje</small></div>
              <div className="metric"><span>Atendimento</span><strong>92%</strong><small>SLA interno</small></div>
            </div>

            <div className="dash-layout">
              <div className="chart-panel">
                <div className="panel-title">Acompanhamento <span>últimos 7 dias</span></div>
                <svg className="line-chart" viewBox="0 0 460 150" aria-hidden="true">
                  <path d="M10 126H450" stroke="rgba(255,255,255,.08)" />
                  <path d="M10 90H450" stroke="rgba(255,255,255,.08)" />
                  <path d="M10 54H450" stroke="rgba(255,255,255,.08)" />
                  <path d="M10 118C48 96 76 88 111 94C150 101 168 64 204 70C246 76 250 35 292 42C329 48 344 82 377 72C410 62 424 39 450 33" fill="none" stroke="#DCE2EB" strokeWidth="3" strokeLinecap="round" />
                  <path d="M10 118C48 96 76 88 111 94C150 101 168 64 204 70C246 76 250 35 292 42C329 48 344 82 377 72C410 62 424 39 450 33V150H10V118Z" fill="rgba(220,226,235,.08)" />
                </svg>
                <div className="bar-row" aria-hidden="true">
                  <span style={{ height: "40%" }} />
                  <span style={{ height: "62%" }} />
                  <span style={{ height: "48%" }} />
                  <span style={{ height: "78%" }} />
                  <span style={{ height: "56%" }} />
                  <span style={{ height: "88%" }} />
                  <span style={{ height: "70%" }} />
                </div>
              </div>

              <div className="case-panel">
                <div className="panel-title">Status de casos <span>hoje</span></div>
                <div className="case-list">
                  <div className="case-item"><div><strong>Contrato revisado</strong><span>Cliente atualizado</span></div><div className="progress"><i style={{ width: "82%" }} /></div></div>
                  <div className="case-item"><div><strong>Prazo interno</strong><span>Tarefa atribuída</span></div><div className="progress"><i style={{ width: "58%" }} /></div></div>
                  <div className="case-item"><div><strong>Portal do cliente</strong><span>Nova mensagem</span></div><div className="progress"><i style={{ width: "71%" }} /></div></div>
                </div>
              </div>
            </div>

            <div className="bottom-panels">
              <div className="task-panel">
                <div className="panel-title">Tarefas pendentes <span>priorizadas</span></div>
                <div className="check-item">Preparar documentos</div>
                <div className="check-item">Responder solicitação</div>
              </div>
              <div className="client-panel">
                <div className="panel-title">Portal do cliente <span>transparente</span></div>
                <div className="portal-strip" aria-hidden="true"><span /><span /><span /></div>
              </div>
              <div className="ops-panel">
                <div className="panel-title">Operação <span>sincronizada</span></div>
                <div className="activity-feed" aria-hidden="true">
                  <span>Status enviado</span>
                  <span>Documento anexado</span>
                  <span>Prazo revisado</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
