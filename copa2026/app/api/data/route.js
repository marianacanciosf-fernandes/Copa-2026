// ============================================================
// API ROUTE — roda no SERVIDOR do Vercel (sem CORS, sem gastar crédito)
// Busca dados reais da football-data.org com fallback RapidAPI
// ============================================================

const FD_KEY = process.env.FOOTBALL_DATA_KEY;
const RAPID_KEY = process.env.RAPIDAPI_KEY;
const RAPID_HOST = process.env.RAPIDAPI_HOST || "free-api-live-football-data.p.rapidapi.com";
const FD_BASE = "https://api.football-data.org/v4";
const WC_ID = 2000; // Copa do Mundo

// Cache simples em memória (revalida a cada 30s)
let cache = {};
const CACHE_TTL = 30 * 1000;

async function fdFetch(path) {
  const res = await fetch(`${FD_BASE}${path}`, {
    headers: { "X-Auth-Token": FD_KEY },
    next: { revalidate: 30 },
  });
  if (!res.ok) throw new Error(`football-data ${res.status}`);
  return res.json();
}

async function rapidLive() {
  const res = await fetch(`https://${RAPID_HOST}/football-get-all-live-matches`, {
    headers: { "x-rapidapi-key": RAPID_KEY, "x-rapidapi-host": RAPID_HOST },
    next: { revalidate: 20 },
  });
  if (!res.ok) throw new Error(`rapid ${res.status}`);
  return res.json();
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type") || "matches";
  const id = searchParams.get("id");

  const cacheKey = `${type}-${id || ""}`;
  if (cache[cacheKey] && Date.now() - cache[cacheKey].time < CACHE_TTL) {
    return Response.json({ ...cache[cacheKey].data, cached: true });
  }

  try {
    let data;
    if (type === "matches") {
      data = await fdFetch(`/competitions/${WC_ID}/matches`);
    } else if (type === "standings") {
      data = await fdFetch(`/competitions/${WC_ID}/standings`);
    } else if (type === "teams") {
      data = await fdFetch(`/competitions/${WC_ID}/teams`);
    } else if (type === "team" && id) {
      data = await fdFetch(`/teams/${id}`);
    } else if (type === "scorers") {
      data = await fdFetch(`/competitions/${WC_ID}/scorers?limit=30`);
    } else if (type === "live") {
      try {
        data = await rapidLive();
      } catch {
        data = await fdFetch(`/competitions/${WC_ID}/matches?status=LIVE`);
      }
    } else {
      return Response.json({ error: "Tipo inválido" }, { status: 400 });
    }

    const result = { ok: true, source: "football-data.org", data, updated: new Date().toISOString() };
    cache[cacheKey] = { time: Date.now(), data: result };
    return Response.json(result);
  } catch (e) {
    return Response.json({ ok: false, error: e.message, source: "football-data.org" }, { status: 502 });
  }
}
