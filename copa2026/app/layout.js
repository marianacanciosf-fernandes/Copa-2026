export const metadata = {
  title: "Copa Tempo Real 2026",
  description: "Acompanhe a Copa do Mundo FIFA 2026 em tempo real — partidas, grupos, seleções, estatísticas e análises.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Oswald:wght@500;700&display=swap" rel="stylesheet" />
      </head>
      <body style={{ margin: 0, background: "#0A0E1A", color: "#E8F0FF", fontFamily: "Inter, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
