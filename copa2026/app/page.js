"use client";
import "./globals.css";
import { useState, useEffect, useRef, useCallback } from "react";
import { T, flagOf, codeFromName, GRUPOS, ESTADIOS, fmtDate, matchStatus } from "../lib/data";

// ============================================================
// API CLIENT — chama nossa própria API route (sem CORS!)
// ============================================================
async function api(type, id) {
  const url = id ? `/api/data?type=${type}&id=${id}` : `/api/data?type=${type}`;
  const res = await fetch(url);
  return res.json();
}

function Spinner({ size = 20 }) {
  return <div className="spin" style={{ width: size, height: size, border: `2px solid ${T.cyan}33`, borderTop: `2px solid ${T.cyan}`, borderRadius: "50%", flexShrink: 0 }} />;
}

// ============================================================
// NAVBAR
// ============================================================
function Navbar({ page, setPage }) {
  const links = [
    { id: "home", l: "🏠 Início" }, { id: "matches", l: "⚽ Partidas" },
    { id: "groups", l: "🗂 Grupos" }, { id: "teams", l: "🛡 Seleções" },
    { id: "scorers", l: "👟 Artilharia" }, { id: "stadiums", l: "🏟 Estádios" },
    { id: "simulator", l: "🎲 Simulador" },
  ];
  return (
    <nav style={{ background: `${T.card}F0`, backdropFilter: "blur(12px)", borderBottom: `1px solid ${T.border}`, position: "sticky", top: 0, zIndex: 100 }}>
      <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 14px", display: "flex", alignItems: "center", height: 52, gap: 1, overflowX: "auto" }}>
        <button onClick={() => setPage("home")} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 7, marginRight: 6, flexShrink: 0 }}>
          <div style={{ width: 28, height: 28, borderRadius: 7, background: `linear-gradient(135deg,${T.cyan},${T.gold})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15 }}>🏆</div>
          <span className="oswald" style={{ fontSize: 16, color: T.text, fontWeight: 700 }}>COPA <span style={{ color: T.cyan }}>2026</span></span>
        </button>
        {links.map(l => <button key={l.id} className={`nav-link${page === l.id ? " active" : ""}`} onClick={() => setPage(l.id)}>{l.l}</button>)}
      </div>
    </nav>
  );
}

// ============================================================
// LIVE INDICATOR — mostra status de atualização automática
// ============================================================
function LiveBar({ updated, onRefresh, loading }) {
  const [time, setTime] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setTime(new Date()), 1000); return () => clearInterval(t); }, []);
  return (
    <div style={{ background: `${T.green}0A`, borderBottom: `1px solid ${T.border}`, padding: "5px 18px", display: "flex", alignItems: "center", gap: 12, fontSize: 11, color: T.muted, flexWrap: "wrap" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <div className="live-dot" style={{ background: T.green, width: 7, height: 7 }} />
        <span style={{ color: T.green, fontWeight: 600 }}>ATUALIZAÇÃO AUTOMÁTICA</span>
      </div>
      <span>·</span>
      <span>Atualiza sozinho a cada 30s</span>
      {updated && <><span>·</span><span style={{ color: T.cyan }}>Última: {new Date(updated).toLocaleTimeString("pt-BR")}</span></>}
      <span style={{ marginLeft: "auto", color: T.cyan }}>{time.toLocaleTimeString("pt-BR")} BRT</span>
      <button className="btn-g" onClick={onRefresh} disabled={loading} style={{ padding: "3px 10px", fontSize: 11 }}>
        {loading ? <Spinner size={11} /> : "↻"}
      </button>
    </div>
  );
}

// ============================================================
// HOME
// ============================================================
function HomePage({ setPage }) {
  return (
    <div style={{ padding: "26px 18px", maxWidth: 1200, margin: "0 auto" }} className="fade-in">
      <div style={{ background: `linear-gradient(135deg,${T.card},#0B1A2E)`, border: `1px solid ${T.border}`, borderRadius: 16, padding: "34px 30px", marginBottom: 22, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -60, right: -60, width: 240, height: 240, borderRadius: "50%", background: `${T.cyan}05` }} />
        <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
          <span className="badge badge-live"><div className="live-dot" style={{ width: 5, height: 5 }} />AO VIVO</span>
          <span className="badge badge-ok">✓ Dados Reais · Atualização Automática</span>
        </div>
        <h1 className="oswald" style={{ fontSize: 38, lineHeight: 1.1, marginBottom: 8 }}>COPA DO MUNDO<br /><span style={{ color: T.cyan }}>FIFA 2026</span></h1>
        <p style={{ color: T.muted, fontSize: 14, marginBottom: 18 }}>Partidas, grupos e seleções atualizados sozinhos em tempo real. Hospedado no Vercel com APIs oficiais.</p>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button className="btn-p" onClick={() => setPage("matches")}>⚽ Partidas</button>
          <button className="btn-g" onClick={() => setPage("teams")}>🛡 Seleções</button>
          <button className="btn-g" onClick={() => setPage("groups")}>🗂 Grupos</button>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))", gap: 12 }}>
        {[{ icon: "⚽", t: "Partidas", d: "Placares ao vivo", p: "matches" }, { icon: "🛡", t: "Seleções", d: "Elenco e estatísticas", p: "teams" }, { icon: "🗂", t: "Grupos", d: "Classificação", p: "groups" }, { icon: "👟", t: "Artilharia", d: "Goleadores", p: "scorers" }, { icon: "🏟", t: "Estádios", d: "16 estádios", p: "stadiums" }, { icon: "🎲", t: "Simulador", d: "Simule grupos", p: "simulator" }].map(c => (
          <button key={c.p} className="mcard mcard-btn" onClick={() => setPage(c.p)}>
            <div style={{ fontSize: 24, marginBottom: 8 }}>{c.icon}</div>
            <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 3 }}>{c.t}</div>
            <div style={{ fontSize: 12, color: T.muted }}>{c.d}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// MATCHES — auto-refresh a cada 30s
// ============================================================
function MatchesPage() {
  const [tab, setTab] = useState("all");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updated, setUpdated] = useState(null);

  const load = useCallback(async () => {
    try {
      const res = await api("matches");
      if (res.ok) { setData(res.data); setUpdated(res.updated); setError(null); }
      else setError(res.error || "Erro ao carregar");
    } catch (e) { setError(e.message); }
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
    const interval = setInterval(load, 30000); // AUTO-REFRESH 30s
    return () => clearInterval(interval);
  }, [load]);

  const matches = data?.matches || [];
  const now = new Date();
  const sets = {
    all: matches.slice(0, 40),
    live: matches.filter(m => ["IN_PLAY","PAUSED"].includes(m.status)),
    today: matches.filter(m => new Date(m.utcDate).toDateString() === now.toDateString()),
    finished: [...matches.filter(m => m.status === "FINISHED")].reverse().slice(0, 30),
  };

  return (
    <div>
      <LiveBar updated={updated} onRefresh={load} loading={loading} />
      <div style={{ padding: "24px 18px", maxWidth: 1000, margin: "0 auto" }} className="fade-in">
        <h2 className="oswald" style={{ fontSize: 24, marginBottom: 16 }}>PARTIDAS</h2>
        <div style={{ display: "flex", gap: 4, marginBottom: 16, background: T.card, padding: 5, borderRadius: 10, border: `1px solid ${T.border}`, overflowX: "auto" }}>
          {[{ id: "all", l: `Todos (${matches.length})` }, { id: "live", l: `🔴 Ao Vivo (${sets.live.length})` }, { id: "today", l: "Hoje" }, { id: "finished", l: "Encerrados" }].map(t => (
            <button key={t.id} className={`tab-btn${tab === t.id ? " active" : ""}`} onClick={() => setTab(t.id)}>{t.l}</button>
          ))}
        </div>
        {loading && !data ? <div style={{ display: "flex", justifyContent: "center", padding: 60 }}><Spinner size={32} /></div>
          : error ? <div style={{ background: `${T.orange}0C`, border: `1px solid ${T.orange}30`, borderRadius: 10, padding: 24, textAlign: "center", color: T.orange }}>⚠️ {error}</div>
          : sets[tab].length === 0 ? <div style={{ textAlign: "center", color: T.muted, padding: 40 }}>Nenhuma partida nesta categoria.</div>
          : <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {sets[tab].map(m => {
                const sl = matchStatus(m.status);
                return (
                  <div key={m.id} className="mcard" style={{ borderColor: sl.live ? `${T.red}55` : T.border }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                      <div style={{ fontSize: 11, color: T.muted, minWidth: 96 }}>
                        <div>{(m.stage || "").replace(/_/g, " ")} {m.group ? `· ${m.group}` : ""}</div>
                        <div>{fmtDate(m.utcDate)}</div>
                      </div>
                      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, flex: 1, justifyContent: "flex-end" }}>
                          <span style={{ fontWeight: 600, fontSize: 13 }}>{m.homeTeam?.shortName || m.homeTeam?.name}</span>
                          <span style={{ fontSize: 20 }}>{flagOf(m.homeTeam?.tla || codeFromName(m.homeTeam?.name))}</span>
                        </div>
                        <div style={{ background: sl.live ? `${T.red}12` : T.cardHover, border: `1px solid ${sl.live ? T.red : T.border}33`, borderRadius: 7, padding: "5px 12px", minWidth: 62, textAlign: "center" }}>
                          <span className="oswald" style={{ fontSize: 18, fontWeight: 700, color: sl.live ? T.red : T.text }}>
                            {m.score?.fullTime?.home ?? m.score?.halfTime?.home ?? "–"} – {m.score?.fullTime?.away ?? m.score?.halfTime?.away ?? "–"}
                          </span>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, flex: 1 }}>
                          <span style={{ fontSize: 20 }}>{flagOf(m.awayTeam?.tla || codeFromName(m.awayTeam?.name))}</span>
                          <span style={{ fontWeight: 600, fontSize: 13 }}>{m.awayTeam?.shortName || m.awayTeam?.name}</span>
                        </div>
                      </div>
                      <div style={{ minWidth: 72, textAlign: "right" }}>
                        {sl.live ? <span className="badge badge-live"><div className="live-dot" style={{ width: 5, height: 5 }} />AO VIVO</span>
                          : <span style={{ fontSize: 11, color: sl.color, fontWeight: 600 }}>{sl.label}</span>}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>}
      </div>
    </div>
  );
}

// ============================================================
// TEAMS — lista + página de detalhe completa
// ============================================================
function TeamsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    api("teams").then(res => {
      if (res.ok) setData(res.data); else setError(res.error);
      setLoading(false);
    });
  }, []);

  if (selectedId) return <TeamDetail teamId={selectedId} onBack={() => setSelectedId(null)} />;

  const teams = (data?.teams || []).filter(t =>
    (t.name || "").toLowerCase().includes(search.toLowerCase()) ||
    (t.shortName || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "24px 18px", maxWidth: 1280, margin: "0 auto" }} className="fade-in">
      <div style={{ marginBottom: 18, display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 12, flexWrap: "wrap" }}>
        <div><h2 className="oswald" style={{ fontSize: 24, marginBottom: 3 }}>SELEÇÕES</h2><div style={{ fontSize: 12, color: T.muted }}>Toque numa seleção para ver elenco e estatísticas</div></div>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Buscar..." style={{ width: 200 }} />
      </div>
      {loading ? <div style={{ display: "flex", justifyContent: "center", padding: 60 }}><Spinner size={32} /></div>
        : error ? <div style={{ background: `${T.orange}0C`, border: `1px solid ${T.orange}30`, borderRadius: 10, padding: 24, textAlign: "center", color: T.orange }}>⚠️ {error}</div>
        : <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(170px,1fr))", gap: 10 }}>
            {teams.map(t => (
              <button key={t.id} className="mcard mcard-btn" onClick={() => setSelectedId(t.id)}>
                <div style={{ fontSize: 36, marginBottom: 8 }}>{flagOf(t.tla || codeFromName(t.name))}</div>
                <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 2 }}>{t.shortName || t.name}</div>
                <div style={{ fontSize: 11, color: T.muted }}>{t.area?.name}</div>
              </button>
            ))}
            {teams.length === 0 && <div style={{ gridColumn: "1/-1", textAlign: "center", color: T.muted, padding: 30 }}>Nenhuma seleção encontrada.</div>}
          </div>}
    </div>
  );
}

function TeamDetail({ teamId, onBack }) {
  const [data, setData] = useState(null);
  const [matchesData, setMatchesData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("elenco");

  useEffect(() => {
    Promise.all([api("team", teamId), api("matches")]).then(([t, m]) => {
      if (t.ok) setData(t.data);
      if (m.ok) setMatchesData(m.data);
      setLoading(false);
    });
  }, [teamId]);

  if (loading) return <div style={{ display: "flex", justifyContent: "center", padding: 80 }}><Spinner size={32} /></div>;
  if (!data) return <div style={{ padding: 40, textAlign: "center", color: T.muted }}>Dados indisponíveis. <button className="btn-g" onClick={onBack}>← Voltar</button></div>;

  const cod = data.tla || codeFromName(data.name);
  const jogosTime = (matchesData?.matches || []).filter(m => m.homeTeam?.id === teamId || m.awayTeam?.id === teamId);
  const squad = data.squad || [];
  const porPosicao = {
    "Goleiro": squad.filter(p => /goalkeeper|goleiro/i.test(p.position || "")),
    "Defesa": squad.filter(p => /defen|back|zaga/i.test(p.position || "")),
    "Meio": squad.filter(p => /midfield|meio/i.test(p.position || "")),
    "Ataque": squad.filter(p => /forward|offen|atac/i.test(p.position || "")),
  };

  return (
    <div style={{ padding: "24px 18px", maxWidth: 900, margin: "0 auto" }} className="fade-in">
      <button onClick={onBack} style={{ background: "none", border: "none", color: T.cyan, cursor: "pointer", fontSize: 13, marginBottom: 14, fontFamily: "Inter,sans-serif" }}>← Voltar às Seleções</button>

      {/* Header da seleção */}
      <div style={{ background: `linear-gradient(135deg,${T.card},#0C1928)`, border: `1px solid ${T.border}`, borderRadius: 16, padding: 26, marginBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span style={{ fontSize: 56 }}>{flagOf(cod)}</span>
          <div>
            <h2 className="oswald" style={{ fontSize: 30 }}>{data.name}</h2>
            <div style={{ fontSize: 13, color: T.muted }}>{data.area?.name}</div>
            {data.coach?.name && <div style={{ fontSize: 12, color: T.cyan, marginTop: 4 }}>👔 Técnico: {data.coach.name}</div>}
            {data.founded && <div style={{ fontSize: 12, color: T.muted }}>Fundada em {data.founded}</div>}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, marginBottom: 16, background: T.card, padding: 5, borderRadius: 10, border: `1px solid ${T.border}`, overflowX: "auto" }}>
        {[{ id: "elenco", l: "👥 Elenco" }, { id: "jogos", l: "⚽ Jogos" }, { id: "info", l: "ℹ️ Informações" }].map(t => (
          <button key={t.id} className={`tab-btn${tab === t.id ? " active" : ""}`} onClick={() => setTab(t.id)}>{t.l}</button>
        ))}
      </div>

      {/* Elenco por posição */}
      {tab === "elenco" && (
        squad.length === 0
          ? <div style={{ textAlign: "center", color: T.muted, padding: 40 }}>Elenco ainda não divulgado oficialmente para esta competição.</div>
          : <div>
              {Object.entries(porPosicao).map(([pos, jogadores]) => jogadores.length > 0 && (
                <div key={pos} style={{ marginBottom: 20 }}>
                  <div style={{ fontWeight: 700, fontSize: 13, color: T.cyan, marginBottom: 10 }}>{pos} ({jogadores.length})</div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 8 }}>
                    {jogadores.map((p, i) => (
                      <div key={i} className="card" style={{ padding: "10px 14px", display: "flex", gap: 10, alignItems: "center" }}>
                        <div style={{ width: 30, height: 30, borderRadius: 7, background: `${T.cyan}18`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: T.cyan, flexShrink: 0 }}>{p.shirtNumber || "—"}</div>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 600 }}>{p.name}</div>
                          <div style={{ fontSize: 11, color: T.muted }}>{p.position} {p.dateOfBirth ? `· ${calcIdade(p.dateOfBirth)} anos` : ""}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
      )}

      {/* Jogos da seleção */}
      {tab === "jogos" && (
        jogosTime.length === 0
          ? <div style={{ textAlign: "center", color: T.muted, padding: 40 }}>Nenhum jogo encontrado.</div>
          : <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {jogosTime.map(m => {
                const sl = matchStatus(m.status);
                return (
                  <div key={m.id} className="mcard" style={{ borderColor: sl.live ? `${T.red}44` : T.border }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                      <div style={{ fontSize: 11, color: T.muted, minWidth: 80 }}>{fmtDate(m.utcDate)}</div>
                      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
                        <span style={{ fontSize: 13, fontWeight: 600, textAlign: "right", flex: 1 }}>{m.homeTeam?.shortName || m.homeTeam?.name}</span>
                        <span style={{ fontSize: 18 }}>{flagOf(m.homeTeam?.tla || codeFromName(m.homeTeam?.name))}</span>
                        <span className="oswald" style={{ fontSize: 16, fontWeight: 700, minWidth: 44, textAlign: "center" }}>
                          {m.score?.fullTime?.home ?? "–"}-{m.score?.fullTime?.away ?? "–"}
                        </span>
                        <span style={{ fontSize: 18 }}>{flagOf(m.awayTeam?.tla || codeFromName(m.awayTeam?.name))}</span>
                        <span style={{ fontSize: 13, fontWeight: 600, flex: 1 }}>{m.awayTeam?.shortName || m.awayTeam?.name}</span>
                      </div>
                      <span style={{ fontSize: 10, color: sl.color, fontWeight: 600, minWidth: 60, textAlign: "right" }}>{sl.label}</span>
                    </div>
                  </div>
                );
              })}
            </div>
      )}

      {/* Informações e histórico */}
      {tab === "info" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 12 }}>
          {[
            { l: "País", v: data.area?.name || "—" },
            { l: "Fundação", v: data.founded || "—" },
            { l: "Técnico", v: data.coach?.name || "—" },
            { l: "Estádio", v: data.venue || "—" },
            { l: "Sigla", v: data.tla || cod },
            { l: "Jogadores", v: squad.length || "—" },
          ].map(s => (
            <div key={s.l} className="card" style={{ padding: 16, textAlign: "center" }}>
              <div style={{ fontSize: 11, color: T.muted, marginBottom: 4 }}>{s.l}</div>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{s.v}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function calcIdade(dob) {
  const diff = Date.now() - new Date(dob).getTime();
  return Math.floor(diff / (365.25 * 24 * 3600 * 1000));
}

// ============================================================
// GROUPS — standings em tempo real
// ============================================================
function GroupsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updated, setUpdated] = useState(null);

  const load = useCallback(async () => {
    const res = await api("standings");
    if (res.ok) { setData(res.data); setUpdated(res.updated); }
    setLoading(false);
  }, []);

  useEffect(() => { load(); const i = setInterval(load, 30000); return () => clearInterval(i); }, [load]);

  const standings = data?.standings || [];

  return (
    <div>
      <LiveBar updated={updated} onRefresh={load} loading={loading} />
      <div style={{ padding: "24px 18px", maxWidth: 1280, margin: "0 auto" }} className="fade-in">
        <h2 className="oswald" style={{ fontSize: 24, marginBottom: 16 }}>FASE DE GRUPOS</h2>
        {loading && !data ? <div style={{ display: "flex", justifyContent: "center", padding: 60 }}><Spinner size={32} /></div>
          : standings.length === 0
          ? <div style={{ textAlign: "center", padding: 40 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>⏳</div>
              <div style={{ fontWeight: 700, marginBottom: 8 }}>Classificação ainda não disponível</div>
              <div style={{ fontSize: 13, color: T.muted }}>Aparece automaticamente quando os jogos começarem. Mostrando grupos do sorteio abaixo:</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 14, marginTop: 20, textAlign: "left" }}>
                {GRUPOS.map(g => (
                  <div key={g.nome} className="card">
                    <div style={{ padding: "10px 14px", borderBottom: `1px solid ${T.border}` }}><span className="oswald" style={{ fontSize: 15, color: T.cyan }}>Grupo {g.nome}</span></div>
                    {g.times.map((t, i) => (
                      <div key={i} style={{ padding: "10px 14px", borderBottom: i < 3 ? `1px solid ${T.border}` : "none", display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ fontSize: 16 }}>{flagOf(g.cods[i])}</span>
                        <span style={{ fontSize: 13 }}>{t}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          : <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 14 }}>
              {standings.map((grp, gi) => (
                <div key={gi} className="card">
                  <div style={{ padding: "10px 14px", borderBottom: `1px solid ${T.border}` }}><span className="oswald" style={{ fontSize: 15, color: T.cyan }}>{grp.group || grp.stage}</span></div>
                  <table>
                    <thead><tr><th>Seleção</th><th>J</th><th>V</th><th>E</th><th>D</th><th>SG</th><th style={{ color: T.cyan }}>Pts</th></tr></thead>
                    <tbody>
                      {grp.table?.map((row, ri) => (
                        <tr key={ri} style={{ background: ri < 2 ? `${T.cyan}04` : "none" }}>
                          <td><div style={{ display: "flex", alignItems: "center", gap: 6 }}><span style={{ fontSize: 10, color: ri < 2 ? T.cyan : T.muted, fontWeight: 700 }}>{row.position}</span><span style={{ fontSize: 16 }}>{flagOf(row.team?.tla || codeFromName(row.team?.name))}</span><span style={{ fontSize: 12, fontWeight: ri < 2 ? 600 : 400 }}>{row.team?.shortName || row.team?.name}</span></div></td>
                          <td style={{ color: T.muted }}>{row.playedGames}</td><td style={{ color: T.green }}>{row.won}</td><td style={{ color: T.muted }}>{row.draw}</td><td style={{ color: T.red }}>{row.lost}</td>
                          <td style={{ color: row.goalDifference > 0 ? T.green : row.goalDifference < 0 ? T.red : T.muted }}>{row.goalDifference > 0 ? "+" : ""}{row.goalDifference}</td>
                          <td><span className="oswald" style={{ fontSize: 15, fontWeight: 700, color: ri < 2 ? T.cyan : T.text }}>{row.points}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>}
      </div>
    </div>
  );
}

// ============================================================
// SCORERS
// ============================================================
function ScorersPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => { api("scorers").then(res => { if (res.ok) setData(res.data); setLoading(false); }); }, []);
  const scorers = data?.scorers || [];
  return (
    <div style={{ padding: "24px 18px", maxWidth: 740, margin: "0 auto" }} className="fade-in">
      <h2 className="oswald" style={{ fontSize: 24, marginBottom: 16 }}>ARTILHARIA</h2>
      {loading ? <div style={{ display: "flex", justifyContent: "center", padding: 60 }}><Spinner size={32} /></div>
        : scorers.length === 0 ? <div style={{ textAlign: "center", color: T.muted, padding: 40 }}><div style={{ fontSize: 32, marginBottom: 10 }}>⏳</div>Artilharia disponível após os primeiros gols.</div>
        : <div className="card">
            {scorers.map((s, i) => (
              <div key={i} style={{ padding: "13px 18px", borderBottom: i < scorers.length - 1 ? `1px solid ${T.border}` : "none", display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 26, textAlign: "center" }}>{i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : i + 1}</div>
                <span style={{ fontSize: 22 }}>{flagOf(s.team?.tla || codeFromName(s.team?.name))}</span>
                <div style={{ flex: 1 }}><div style={{ fontWeight: 700, fontSize: 14 }}>{s.player?.name}</div><div style={{ fontSize: 11, color: T.muted }}>{s.team?.name}</div></div>
                <div style={{ textAlign: "center" }}><div className="oswald" style={{ fontSize: 24, color: T.gold, fontWeight: 700 }}>{s.goals}</div><div style={{ fontSize: 10, color: T.muted }}>gols</div></div>
              </div>
            ))}
          </div>}
    </div>
  );
}

// ============================================================
// STADIUMS
// ============================================================
function StadiumsPage() {
  const [filtro, setFiltro] = useState("todos");
  const lista = filtro === "todos" ? ESTADIOS : ESTADIOS.filter(e => e.pais === filtro);
  return (
    <div style={{ padding: "24px 18px", maxWidth: 1100, margin: "0 auto" }} className="fade-in">
      <h2 className="oswald" style={{ fontSize: 24, marginBottom: 16 }}>ESTÁDIOS</h2>
      <div style={{ display: "flex", gap: 4, marginBottom: 18, background: T.card, padding: 5, borderRadius: 10, border: `1px solid ${T.border}` }}>
        {["todos", "EUA", "México", "Canadá"].map(x => <button key={x} className={`tab-btn${filtro === x ? " active" : ""}`} onClick={() => setFiltro(x)}>{x === "todos" ? "Todos" : x}</button>)}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(250px,1fr))", gap: 12 }}>
        {lista.map((e, i) => (
          <div key={i} className="card" style={{ padding: 20 }}>
            <div style={{ fontSize: 24, marginBottom: 10 }}>{e.flag}</div>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{e.nome}</div>
            <div style={{ fontSize: 12, color: T.muted, marginBottom: 10 }}>{e.cidade} · {e.pais}</div>
            <div style={{ background: `${T.cyan}10`, border: `1px solid ${T.cyan}22`, borderRadius: 6, padding: "4px 10px", display: "inline-block" }}>
              <span style={{ fontSize: 12, color: T.cyan, fontWeight: 600 }}>{e.cap.toLocaleString("pt-BR")} lugares</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// SIMULADOR (com filtro de grupo)
// ============================================================
function SimulatorPage() {
  const [grupoSel, setGrupoSel] = useState("C");
  const [placares, setPlacares] = useState({});
  const grupo = GRUPOS.find(g => g.nome === grupoSel);
  const times = grupo.times.map((nome, i) => ({ pais: nome, cod: grupo.cods[i] }));
  const jogos = [];
  for (let i = 0; i < times.length; i++) for (let j = i + 1; j < times.length; j++) jogos.push({ casa: times[i], visit: times[j] });

  const setP = (idx, campo, val) => setPlacares(p => ({ ...p, [`${grupoSel}-${idx}-${campo}`]: val }));

  const tab = {};
  times.forEach(t => tab[t.cod] = { pts: 0, sg: 0, gp: 0, pais: t.pais });
  jogos.forEach((j, i) => {
    const gc = parseInt(placares[`${grupoSel}-${i}-c`]), gv = parseInt(placares[`${grupoSel}-${i}-v`]);
    if (!isNaN(gc) && !isNaN(gv)) {
      tab[j.casa.cod].gp += gc; tab[j.casa.cod].sg += gc - gv;
      tab[j.visit.cod].gp += gv; tab[j.visit.cod].sg += gv - gc;
      if (gc > gv) tab[j.casa.cod].pts += 3; else if (gv > gc) tab[j.visit.cod].pts += 3;
      else { tab[j.casa.cod].pts += 1; tab[j.visit.cod].pts += 1; }
    }
  });
  const classif = Object.entries(tab).map(([cod, d]) => ({ cod, ...d })).sort((a, b) => b.pts - a.pts || b.sg - a.sg || b.gp - a.gp);

  return (
    <div style={{ padding: "24px 18px", maxWidth: 760, margin: "0 auto" }} className="fade-in">
      <h2 className="oswald" style={{ fontSize: 24, marginBottom: 8 }}>🎲 SIMULADOR</h2>
      <div style={{ background: `${T.orange}10`, border: `1px solid ${T.orange}33`, borderRadius: 10, padding: "12px 16px", marginBottom: 18, display: "flex", alignItems: "center", gap: 10 }}>
        <span className="badge badge-sim">⚠️ SIMULAÇÃO</span><span style={{ fontSize: 12, color: T.muted }}>Resultados fictícios — não afetam a classificação oficial.</span>
      </div>
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 12, color: T.muted, marginBottom: 8 }}>Selecione o grupo:</div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {GRUPOS.map(g => <button key={g.nome} onClick={() => setGrupoSel(g.nome)} style={{ background: grupoSel === g.nome ? `${T.cyan}18` : T.card, border: `1px solid ${grupoSel === g.nome ? T.cyan : T.border}`, color: grupoSel === g.nome ? T.cyan : T.muted, padding: "8px 14px", borderRadius: 8, cursor: "pointer", fontFamily: "Inter,sans-serif", fontSize: 13, fontWeight: 600 }}>Grupo {g.nome}</button>)}
        </div>
      </div>
      <div className="card" style={{ padding: 18, marginBottom: 18 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <span style={{ fontWeight: 700, fontSize: 13 }}>Placares · Grupo {grupoSel}</span>
          <button className="btn-g" onClick={() => setPlacares({})} style={{ fontSize: 11, padding: "5px 10px" }}>🗑 Limpar</button>
        </div>
        {jogos.map((j, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10, justifyContent: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, flex: 1, justifyContent: "flex-end" }}><span style={{ fontSize: 12 }}>{j.casa.pais}</span><span style={{ fontSize: 18 }}>{flagOf(j.casa.cod)}</span></div>
            <input type="number" min="0" max="20" value={placares[`${grupoSel}-${i}-c`] || ""} onChange={e => setP(i, "c", e.target.value)} style={{ width: 42, textAlign: "center", padding: 6 }} />
            <span style={{ color: T.muted }}>×</span>
            <input type="number" min="0" max="20" value={placares[`${grupoSel}-${i}-v`] || ""} onChange={e => setP(i, "v", e.target.value)} style={{ width: 42, textAlign: "center", padding: 6 }} />
            <div style={{ display: "flex", alignItems: "center", gap: 6, flex: 1 }}><span style={{ fontSize: 18 }}>{flagOf(j.visit.cod)}</span><span style={{ fontSize: 12 }}>{j.visit.pais}</span></div>
          </div>
        ))}
      </div>
      <div className="card">
        <div style={{ padding: "12px 16px", borderBottom: `1px solid ${T.border}`, display: "flex", justifyContent: "space-between" }}>
          <span className="oswald" style={{ fontSize: 15, color: T.orange }}>CLASSIFICAÇÃO SIMULADA · GRUPO {grupoSel}</span><span className="badge badge-sim">SIMULAÇÃO</span>
        </div>
        <table>
          <thead><tr><th>Seleção</th><th>Pts</th><th>SG</th><th>GP</th></tr></thead>
          <tbody>
            {classif.map((t, i) => (
              <tr key={t.cod} style={{ background: i < 2 ? `${T.orange}08` : "none" }}>
                <td><div style={{ display: "flex", alignItems: "center", gap: 6 }}><span style={{ fontSize: 10, color: i < 2 ? T.orange : T.muted, fontWeight: 700 }}>{i + 1}</span><span style={{ fontSize: 16 }}>{flagOf(t.cod)}</span><span style={{ fontSize: 13, fontWeight: i < 2 ? 600 : 400 }}>{t.pais}</span>{i < 2 && <span style={{ fontSize: 9, color: T.orange }}>✓</span>}</div></td>
                <td><span className="oswald" style={{ fontWeight: 700, color: i < 2 ? T.orange : T.text }}>{t.pts}</span></td>
                <td style={{ color: T.muted }}>{t.sg > 0 ? "+" : ""}{t.sg}</td><td style={{ color: T.muted }}>{t.gp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ============================================================
// APP ROOT
// ============================================================
export default function Page() {
  const [page, setPage] = useState("home");
  const pages = {
    home: <HomePage setPage={setPage} />,
    matches: <MatchesPage />,
    groups: <GroupsPage />,
    teams: <TeamsPage />,
    scorers: <ScorersPage />,
    stadiums: <StadiumsPage />,
    simulator: <SimulatorPage />,
  };
  return (
    <div style={{ minHeight: "100vh", background: T.navy }}>
      <Navbar page={page} setPage={setPage} />
      <main>{pages[page] || pages.home}</main>
      <footer style={{ borderTop: `1px solid ${T.border}`, padding: 18, marginTop: 40, textAlign: "center" }}>
        <div style={{ fontSize: 12, color: T.muted, marginBottom: 3 }}>🏆 <strong style={{ color: T.text }}>Copa Tempo Real 2026</strong> <span className="badge badge-ok" style={{ marginLeft: 8, fontSize: 10 }}>✓ Atualização Automática</span></div>
        <div style={{ fontSize: 11, color: `${T.muted}66` }}>football-data.org + RapidAPI · Hospedado no Vercel</div>
      </footer>
    </div>
  );
}
