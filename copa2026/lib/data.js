// ============================================================
// Dados estáticos da Copa 2026 (grupos confirmados no sorteio)
// Os placares/classificação vêm da API em tempo real.
// ============================================================

export const T = {
  navy: "#0A0E1A", card: "#111827", cardHover: "#1A2540",
  border: "#1E2D45", cyan: "#00D4FF", gold: "#FFD700",
  red: "#FF4444", green: "#00E676", orange: "#FF9800",
  text: "#E8F0FF", muted: "#6B7FA3", accent2: "#7C3AED",
};

export const FLAGS = {
  MEX:"🇲🇽",RSA:"🇿🇦",KOR:"🇰🇷",CZE:"🇨🇿",CAN:"🇨🇦",QAT:"🇶🇦",SUI:"🇨🇭",BRA:"🇧🇷",MAR:"🇲🇦",
  HAI:"🇭🇹",SCO:"🏴󠁧󠁢󠁳󠁣󠁴󠁿",USA:"🇺🇸",PAR:"🇵🇾",AUS:"🇦🇺",GER:"🇩🇪",CUR:"🏳",CIV:"🇨🇮",
  ECU:"🇪🇨",NED:"🇳🇱",JPN:"🇯🇵",TUN:"🇹🇳",BEL:"🇧🇪",EGY:"🇪🇬",IRN:"🇮🇷",NZL:"🇳🇿",
  ESP:"🇪🇸",CPV:"🇨🇻",SAU:"🇸🇦",URU:"🇺🇾",FRA:"🇫🇷",SEN:"🇸🇳",NOR:"🇳🇴",ARG:"🇦🇷",
  ALG:"🇩🇿",DZA:"🇩🇿",AUT:"🇦🇹",JOR:"🇯🇴",POR:"🇵🇹",UZB:"🇺🇿",COL:"🇨🇴",ENG:"🏴󠁧󠁢󠁥󠁮󠁧󠁿",SRB:"🇷🇸",
  PAN:"🇵🇦",EUR:"🌍",REP:"🌍",
};
export const flagOf = c => FLAGS[(c || "").toUpperCase()] || "🏳";

// Mapeamento de nomes da API para códigos de bandeira
export function codeFromName(name) {
  if (!name) return "";
  const map = {
    "Brazil": "BRA", "Brasil": "BRA", "Argentina": "ARG", "France": "FRA", "França": "FRA",
    "Spain": "ESP", "Espanha": "ESP", "Germany": "GER", "Alemanha": "GER", "England": "ENG",
    "Portugal": "POR", "Netherlands": "NED", "Holanda": "NED", "Mexico": "MEX", "México": "MEX",
    "South Africa": "RSA", "South Korea": "KOR", "Morocco": "MAR", "Marrocos": "MAR",
    "Croatia": "CRO", "Belgium": "BEL", "Uruguay": "URU", "Colombia": "COL", "Japan": "JPN",
    "Senegal": "SEN", "Norway": "NOR", "Egypt": "EGY", "Iran": "IRN", "Canada": "CAN",
    "United States": "USA", "USA": "USA", "Switzerland": "SUI", "Qatar": "QAT", "Austria": "AUT",
    "Scotland": "SCO", "Haiti": "HAI", "Ecuador": "ECU", "Paraguay": "PAR", "Australia": "AUS",
  };
  return map[name] || name.slice(0, 3).toUpperCase();
}

export const GRUPOS = [
  { nome: "A", times: ["México", "Coreia do Sul", "Rep. Tcheca", "África do Sul"], cods: ["MEX","KOR","CZE","RSA"] },
  { nome: "B", times: ["Canadá", "Catar", "Suíça", "Rep. Europeia"], cods: ["CAN","QAT","SUI","EUR"] },
  { nome: "C", times: ["Brasil", "Marrocos", "Haiti", "Escócia"], cods: ["BRA","MAR","HAI","SCO"] },
  { nome: "D", times: ["Estados Unidos", "Paraguai", "Austrália", "Rep. Europeia"], cods: ["USA","PAR","AUS","EUR"] },
  { nome: "E", times: ["Alemanha", "Curaçao", "Costa do Marfim", "Equador"], cods: ["GER","CUR","CIV","ECU"] },
  { nome: "F", times: ["Holanda", "Japão", "Tunísia", "Rep. Europeia"], cods: ["NED","JPN","TUN","EUR"] },
  { nome: "G", times: ["Bélgica", "Egito", "Irã", "Nova Zelândia"], cods: ["BEL","EGY","IRN","NZL"] },
  { nome: "H", times: ["Espanha", "Cabo Verde", "Arábia Saudita", "Uruguai"], cods: ["ESP","CPV","SAU","URU"] },
  { nome: "I", times: ["França", "Senegal", "Noruega", "Rep. Mundial 2"], cods: ["FRA","SEN","NOR","REP"] },
  { nome: "J", times: ["Argentina", "Argélia", "Áustria", "Jordânia"], cods: ["ARG","DZA","AUT","JOR"] },
  { nome: "K", times: ["Portugal", "Uzbequistão", "Colômbia", "Rep. Mundial 1"], cods: ["POR","UZB","COL","REP"] },
  { nome: "L", times: ["Inglaterra", "Sérvia", "Panamá", "Repescagem"], cods: ["ENG","SRB","PAN","REP"] },
];

export const ESTADIOS = [
  { nome: "Estádio Azteca", cidade: "Cidade do México", pais: "México", cap: 87600, flag: "🇲🇽" },
  { nome: "Estádio Akron", cidade: "Guadalajara", pais: "México", cap: 49850, flag: "🇲🇽" },
  { nome: "Estádio BBVA", cidade: "Monterrey", pais: "México", cap: 53500, flag: "🇲🇽" },
  { nome: "BMO Field", cidade: "Toronto", pais: "Canadá", cap: 45736, flag: "🇨🇦" },
  { nome: "BC Place", cidade: "Vancouver", pais: "Canadá", cap: 54500, flag: "🇨🇦" },
  { nome: "Stade Saputo", cidade: "Montreal", pais: "Canadá", cap: 19619, flag: "🇨🇦" },
  { nome: "MetLife Stadium", cidade: "Nova York/NJ", pais: "EUA", cap: 82500, flag: "🇺🇸" },
  { nome: "SoFi Stadium", cidade: "Los Angeles", pais: "EUA", cap: 70240, flag: "🇺🇸" },
  { nome: "AT&T Stadium", cidade: "Dallas", pais: "EUA", cap: 80000, flag: "🇺🇸" },
  { nome: "Levi's Stadium", cidade: "San Francisco", pais: "EUA", cap: 68500, flag: "🇺🇸" },
  { nome: "Lumen Field", cidade: "Seattle", pais: "EUA", cap: 68740, flag: "🇺🇸" },
  { nome: "Arrowhead Stadium", cidade: "Kansas City", pais: "EUA", cap: 76416, flag: "🇺🇸" },
  { nome: "Lincoln Financial", cidade: "Filadélfia", pais: "EUA", cap: 69796, flag: "🇺🇸" },
  { nome: "NRG Stadium", cidade: "Houston", pais: "EUA", cap: 72220, flag: "🇺🇸" },
  { nome: "Mercedes-Benz", cidade: "Atlanta", pais: "EUA", cap: 71000, flag: "🇺🇸" },
  { nome: "Gillette Stadium", cidade: "Boston", pais: "EUA", cap: 65878, flag: "🇺🇸" },
];

export function fmtDate(str) {
  if (!str) return "—";
  return new Date(str).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo" });
}

export function matchStatus(s) {
  if (!s) return { label: "—", color: T.muted, live: false };
  if (["IN_PLAY","PAUSED","LIVE"].includes(s)) return { label: "AO VIVO", color: T.red, live: true };
  if (["FINISHED"].includes(s)) return { label: "Encerrado", color: T.muted, live: false };
  if (["TIMED","SCHEDULED"].includes(s)) return { label: "Agendado", color: T.cyan, live: false };
  return { label: s, color: T.muted, live: false };
}
