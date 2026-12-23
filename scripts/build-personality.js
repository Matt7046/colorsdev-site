const fs = require("fs");
const path = require("path");

const t = JSON.parse(
  fs.readFileSync(path.join(__dirname, "_personality_it.json"), "utf8")
);

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/\\n/g, "\n");
}

function section(title, body) {
  return `
        <h2>${esc(title)}</h2>
        <p class="pre">${esc(body)}</p>`;
}

const html = `<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="description" content="${esc(t.personality_page_title)} — colorsdev.tech" />
  <title>${esc(t.personality_page_title)} · colorsdev.tech</title>
  <link rel="canonical" href="https://colorsdev.tech/personality" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg: #08080a;
      --panel: rgba(15, 22, 38, 0.92);
      --line: rgba(59, 130, 246, 0.26);
      --text: #e8eff7;
      --muted: #94a3b8;
      --primary: #60a5fa;
      --brand-grad: linear-gradient(90deg, #00c2ff 0%, #2e5bff 48%, #e056fd 100%);
    }
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      min-height: 100%;
      font-family: "Sora", "Segoe UI", system-ui, sans-serif;
      color: var(--text);
      background:
        radial-gradient(ellipse 120% 80% at 12% -10%, rgba(96, 165, 250, 0.22), transparent 55%),
        radial-gradient(ellipse 90% 60% at 95% 8%, rgba(224, 86, 253, 0.14), transparent 50%),
        linear-gradient(188deg, #151518 0%, var(--bg) 48%, #030304 100%);
    }
    a { color: var(--primary); }
    .top {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
      padding: 1.5rem 1.25rem 0.5rem;
      text-align: center;
    }
    .top img {
      height: clamp(56px, 10vw, 72px);
      width: auto;
      max-width: min(280px, 78vw);
      object-fit: contain;
    }
    .top .brand {
      margin: 0;
      font-size: 0.85rem;
      font-weight: 600;
      letter-spacing: 0.02em;
      background: var(--brand-grad);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }
    .top .back {
      margin-top: 0.35rem;
      font-size: 0.9rem;
      text-decoration: none;
    }
    .top .back:hover { text-decoration: underline; }
    .shell {
      display: flex;
      justify-content: center;
      padding: 1rem 1.25rem 3rem;
    }
    .paper {
      width: 100%;
      max-width: 960px;
      background: var(--panel);
      border: 1px solid var(--line);
      border-radius: 12px;
      padding: clamp(1.25rem, 3vw, 2rem);
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.35);
    }
    h1 {
      margin: 0 0 1.25rem;
      font-size: clamp(1.35rem, 3vw, 1.85rem);
      font-weight: 700;
      color: var(--primary);
    }
    .card {
      background: rgba(59, 130, 246, 0.1);
      border: 1px solid rgba(59, 130, 246, 0.28);
      border-radius: 12px;
      padding: 1.25rem;
      margin-bottom: 1.25rem;
    }
    h2 {
      font-size: 1.2rem;
      font-weight: 700;
      margin: 1.75rem 0 0.75rem;
      color: var(--primary);
    }
    .card h2 { margin-top: 0; }
    p {
      margin: 0 0 0.85rem;
      line-height: 1.65;
      color: var(--text);
      font-size: 1rem;
    }
    .muted { color: var(--muted); }
    .pre { white-space: pre-line; }
    strong { font-weight: 600; color: #fff; }
  </style>
</head>
<body>
  <header class="top">
    <a href="/" aria-label="colorsdev.tech">
      <img src="/logo-colorsdev-v2.png" alt="" width="220" height="70" />
    </a>
    <p class="brand">colorsdev.tech</p>
    <a class="back" href="/">← Torna al sito</a>
  </header>

  <main class="shell">
    <article class="paper">
      <h1>${esc(t.personality_page_title)}</h1>

      <div class="card">
        <h2>${esc(t.profilo_anagrafico)}</h2>
        <p><strong>${esc(t.nome_cognome)}:</strong> ${esc(t.personality_name_value)}</p>
        <p><strong>${esc(t.telefono)}:</strong> ${esc(t.personality_phone_value)}</p>
        <p><strong>${esc(t.email_contatto)}:</strong> ${esc(t.personality_email_value)}</p>
      </div>

      <p>${esc(t.personality_prompt_1)}</p>
      <p class="muted">${esc(t.personality_intro_limit)}</p>
      <p>${esc(t.personality_intro_frame)}</p>
${section(t.personality_general_title, t.personality_general_body)}
${section(t.personality_type_title, t.personality_type_body)}
${section(t.personality_goals_title, t.personality_goals_body)}
${section(t.personality_insecurities_title, t.personality_insecurities_body)}
${section(t.personality_fears_title, t.personality_fears_body)}
${section(t.personality_wants_title, t.personality_wants_body)}
${section(t.personality_final_title, t.personality_final_body)}
    </article>
  </main>
</body>
</html>
`;

const outDir = path.join(__dirname, "..", "web", "personality");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "index.html"), html, "utf8");
console.log("wrote", path.join(outDir, "index.html"));
