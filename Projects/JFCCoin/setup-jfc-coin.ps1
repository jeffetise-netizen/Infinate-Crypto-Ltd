$downloads = (New-Object -ComObject Shell.Application).NameSpace('shell:Downloads').Self.Path
if (-not $downloads -or -not (Test-Path $downloads)) {
  $downloads = Join-Path $env:USERPROFILE "Downloads"
}
$base = Join-Path $downloads "Infinatecrypto"
$coin = Join-Path $base "JFC\Coin"
New-Item -ItemType Directory -Force -Path $coin | Out-Null

$rootHtml = @'
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="refresh" content="0; url=./JFC/Coin/index.html">
  <title>https://infininatecryptoltd.com/JFC/Coin</title>
  <script>window.location.replace('./JFC/Coin/index.html');</script>
</head>
<body style="background:#070A12;color:#F4F6FA;font-family:system-ui,sans-serif;display:grid;place-items:center;min-height:100vh;margin:0;">
  <div style="text-align:center;padding:24px;">
    <h1>JFC Coin — Infinatecrypto Ltd</h1>
    <p>Opening <a href="./JFC/Coin/index.html" style="color:#F5B841;">https://infininatecryptoltd.com/JFC/Coin</a>...</p>
  </div>
</body>
</html>
'@

$coinHtml = @'
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Official website for JFC Crypto Currency by Infinatecrypto Ltd.">
  <title>https://infininatecryptoltd.com/JFC/Coin</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <header class="site-header">
    <div class="container nav-wrap">
      <a class="brand" href="#top" aria-label="JFC Coin Home">
        <span class="brand-name">JFC Coin</span>
      </a>
      <button id="menuToggle" class="menu-toggle" aria-label="Toggle menu" aria-expanded="false" aria-controls="navLinks">Menu</button>
      <nav id="navLinks" class="nav-links">
        <a href="#features">Features</a>
        <a href="#tokenomics">Tokenomics</a>
        <a href="#roadmap">Roadmap</a>
        <a href="#how-to-buy">How to Buy</a>
        <a href="#faq">FAQ</a>
      </nav>
    </div>
  </header>

  <main id="top">
    <section class="hero">
      <div class="container hero-grid">
        <div class="hero-copy">
          <p class="eyebrow">Infinatecrypto Ltd · Official Ecosystem</p>
          <h1>The Future of Digital Finance with <span class="gold-text">JFC Coin</span></h1>
          <p class="lead">Fast, low-fee cryptocurrency built for borderless utility. Official portal: <strong>https://infininatecryptoltd.com/JFC/Coin</strong>.</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="#tokenomics">Explore Tokenomics</a>
            <a class="btn btn-outline" href="#how-to-buy">How to Get JFC</a>
          </div>
          <div class="contract-box">
            <span class="contract-label">JFC Smart Contract Address</span>
            <div class="contract-row">
              <code id="contractAddress">0x0000000000000000000000000000000000000JFC</code>
              <button id="copyContractBtn" class="btn-copy" type="button">Copy Address</button>
            </div>
            <span id="copyStatus" class="copy-status" aria-live="polite"></span>
          </div>
        </div>

        <div class="calculator-card">
          <div class="card-top">
            <h2>JFC Value Calculator</h2>
            <span class="rate-text">Reference Rate · 1 JFC = $0.25</span>
          </div>
          <div class="input-group">
            <label for="usdInput">Amount in USD ($)</label>
            <input id="usdInput" type="number" min="0" step="any" value="100">
          </div>
          <div class="preset-row">
            <button type="button" class="preset-btn" data-usd="50">$50</button>
            <button type="button" class="preset-btn" data-usd="100">$100</button>
            <button type="button" class="preset-btn" data-usd="500">$500</button>
            <button type="button" class="preset-btn" data-usd="1000">$1,000</button>
          </div>
          <div class="input-group">
            <label for="jfcInput">Estimated JFC Coins</label>
            <input id="jfcInput" type="number" min="0" step="any" value="400.00">
          </div>
          <p class="calc-note">Reference calculator. Connect your live market feed in script.js after exchange listing.</p>
        </div>
      </div>
    </section>

    <section class="stats-strip">
      <div class="container stats-grid">
        <div class="stat-item"><span class="stat-val">JFC</span><span class="stat-lbl">Coin Ticker</span></div>
        <div class="stat-item"><span class="stat-val">1,000,000,000</span><span class="stat-lbl">Target Total Supply</span></div>
        <div class="stat-item"><span class="stat-val">&lt; 3 Sec</span><span class="stat-lbl">Settlement Speed</span></div>
        <div class="stat-item"><span class="stat-val">Web3</span><span class="stat-lbl">Decentralized Utility</span></div>
      </div>
    </section>

    <section id="features" class="section">
      <div class="container">
        <div class="section-head">
          <h2>Why JFC Coin?</h2>
          <p>Designed by Infinatecrypto Ltd to deliver practical everyday crypto performance.</p>
        </div>
        <div class="card-grid four-col">
          <article class="info-card"><h3>01. Fast Transfers</h3><p>Near-instant peer-to-peer transactions without waiting on slow legacy banking rails.</p></article>
          <article class="info-card"><h3>02. Low Gas Fees</h3><p>Optimized token architecture built to keep everyday transfers affordable globally.</p></article>
          <article class="info-card"><h3>03. Transparent Supply</h3><p>Publicly verifiable tokenomics and clear allocation rules on-chain.</p></article>
          <article class="info-card"><h3>04. Ecosystem Utility</h3><p>Powering staking rewards, merchant payments, and future Infinatecrypto apps.</p></article>
        </div>
      </div>
    </section>

    <section id="tokenomics" class="section section-alt">
      <div class="container">
        <div class="section-head">
          <h2>JFC Tokenomics</h2>
          <p>Allocation framework across 1,000,000,000 JFC total supply.</p>
        </div>
        <div class="token-panel">
          <div class="token-row"><span>Community &amp; Liquidity Pool</span><span>50%</span></div>
          <div class="bar"><div class="fill" style="width:50%"></div></div>
          <div class="token-row"><span>Ecosystem &amp; Staking Rewards</span><span>20%</span></div>
          <div class="bar"><div class="fill" style="width:20%"></div></div>
          <div class="token-row"><span>Core Development</span><span>15%</span></div>
          <div class="bar"><div class="fill" style="width:15%"></div></div>
          <div class="token-row"><span>Marketing &amp; Partnerships</span><span>10%</span></div>
          <div class="bar"><div class="fill" style="width:10%"></div></div>
          <div class="token-row"><span>Treasury Reserve</span><span>5%</span></div>
          <div class="bar"><div class="fill" style="width:5%"></div></div>
        </div>
      </div>
    </section>

    <section id="roadmap" class="section">
      <div class="container">
        <div class="section-head">
          <h2>Project Roadmap</h2>
          <p>Milestones for the growth of JFC Coin and Infinatecrypto Ltd.</p>
        </div>
        <div class="card-grid four-col">
          <article class="info-card"><span class="phase">Phase 1</span><h3>Launch &amp; Website</h3><p>Brand identity, official web portal launch, and community channels.</p></article>
          <article class="info-card"><span class="phase">Phase 2</span><h3>Contract &amp; Audit</h3><p>Smart contract deployment, security audit, and verified block explorer listing.</p></article>
          <article class="info-card"><span class="phase">Phase 3</span><h3>DEX &amp; Staking</h3><p>Decentralized exchange liquidity launch, price tracking, and staking portal.</p></article>
          <article class="info-card"><span class="phase">Phase 4</span><h3>Global Expansion</h3><p>Merchant integrations, cross-chain bridges, and CEX listing applications.</p></article>
        </div>
      </div>
    </section>

    <section id="how-to-buy" class="section section-alt">
      <div class="container">
        <div class="section-head">
          <h2>How to Get JFC Coin</h2>
          <p>Three straightforward steps once your JFC smart contract is live on-chain.</p>
        </div>
        <div class="card-grid three-col">
          <article class="info-card"><span class="phase">Step 1</span><h3>Create a Web3 Wallet</h3><p>Install a trusted non-custodial wallet and safely back up your recovery phrase offline.</p></article>
          <article class="info-card"><span class="phase">Step 2</span><h3>Add Funds &amp; Verify Contract</h3><p>Fund your wallet with the base network coin and always copy the official JFC contract address above.</p></article>
          <article class="info-card"><span class="phase">Step 3</span><h3>Swap for JFC</h3><p>Connect to the supported decentralized exchange, paste the JFC contract address, and confirm your swap.</p></article>
        </div>
      </div>
    </section>

    <section id="faq" class="section">
      <div class="container">
        <div class="section-head">
          <h2>Frequently Asked Questions</h2>
        </div>
        <div class="faq-list">
          <div class="faq-item">
            <button class="faq-question" type="button" aria-expanded="false">What is JFC Coin?</button>
            <div class="faq-answer"><p>JFC Coin is the flagship digital currency project developed under Infinatecrypto Ltd, built for fast transactions and ecosystem utility.</p></div>
          </div>
          <div class="faq-item">
            <button class="faq-question" type="button" aria-expanded="false">Where do I find the official JFC contract address?</button>
            <div class="faq-answer"><p>Always verify the official contract address published directly on https://infininatecryptoltd.com/JFC/Coin before making any swap.</p></div>
          </div>
          <div class="faq-item">
            <button class="faq-question" type="button" aria-expanded="false">Can I customize this website template?</button>
            <div class="faq-answer"><p>Yes. All HTML, CSS, and JavaScript files are clean and ready to edit inside Visual Studio Code.</p></div>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <div>
        <strong>JFC Coin — Infinatecrypto Ltd</strong>
        <p>Portal: https://infininatecryptoltd.com/JFC/Coin</p>
      </div>
      <p class="disclaimer">Disclaimer: Cryptocurrency carries risk. Verify contract address and live rate before public launch. &copy; <span id="year"></span> Infinatecrypto Ltd.</p>
    </div>
  </footer>
  <script src="script.js"></script>
</body>
</html>
'@

$coinCss = @'
:root {
  --bg: #070A12;
  --bg-alt: #0B101B;
  --card: #0F1624;
  --border: rgba(255, 255, 255, 0.1);
  --gold: #F5B841;
  --gold-dark: #D97706;
  --emerald: #10B981;
  --text: #F4F6FA;
  --muted: #94A3B8;
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
  color: var(--text);
  background: var(--bg);
  line-height: 1.6;
}
a { color: inherit; text-decoration: none; }
.container { width: min(1140px, 92%); margin: 0 auto; }
.site-header {
  position: sticky; top: 0; z-index: 50;
  background: rgba(7, 10, 18, 0.92); backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border);
}
.nav-wrap { display: flex; align-items: center; justify-content: space-between; padding: 16px 0; gap: 24px; }
.brand-name { font-weight: 800; font-size: 1.1rem; white-space: nowrap; }
.nav-links { display: flex; gap: 24px; font-size: 0.95rem; color: var(--muted); }
.nav-links a { white-space: nowrap; }
.nav-links a:hover { color: var(--gold); }
.menu-toggle { display: none; background: transparent; color: var(--text); border: 1px solid var(--border); padding: 8px 14px; border-radius: 8px; cursor: pointer; }
.hero { padding: 68px 0 54px; }
.hero-grid { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 36px; align-items: stretch; }
.eyebrow { color: var(--gold); font-size: 0.88rem; font-weight: 600; margin: 0; }
.hero h1 { font-size: clamp(2.25rem, 4vw, 3.25rem); line-height: 1.12; margin: 14px 0 18px; }
.gold-text { color: var(--gold); }
.lead { color: var(--muted); font-size: 1.05rem; margin-bottom: 24px; word-break: break-word; }
.hero-actions { display: flex; flex-wrap: wrap; gap: 14px; margin-bottom: 26px; }
.btn { display: inline-block; padding: 12px 22px; border-radius: 10px; font-weight: 700; transition: transform 0.15s ease; }
.btn:hover { transform: translateY(-1px); }
.btn-primary { background: linear-gradient(135deg, var(--gold), var(--gold-dark)); color: #070A12; }
.btn-outline { border: 1px solid var(--border); background: rgba(255, 255, 255, 0.04); }
.contract-box { background: var(--card); border: 1px solid var(--border); border-radius: 12px; padding: 16px; }
.contract-label { display: block; font-size: 0.8rem; color: var(--muted); margin-bottom: 8px; }
.contract-row { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; justify-content: space-between; }
.contract-row code { font-size: 0.86rem; color: var(--emerald); word-break: break-all; }
.btn-copy { background: var(--gold); color: #070A12; border: 0; padding: 8px 14px; border-radius: 8px; font-weight: 700; cursor: pointer; }
.copy-status { display: block; margin-top: 6px; font-size: 0.82rem; color: var(--emerald); min-height: 18px; }
.calculator-card { background: var(--card); border: 1px solid rgba(245, 184, 65, 0.25); border-radius: 14px; padding: 24px; }
.card-top { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 18px; }
.card-top h2 { margin: 0; font-size: 1.25rem; }
.rate-text { font-size: 0.82rem; color: var(--emerald); font-weight: 600; }
.input-group { margin-bottom: 14px; }
.input-group label { display: block; font-size: 0.85rem; color: var(--muted); margin-bottom: 6px; }
.input-group input { width: 100%; padding: 12px; border-radius: 10px; border: 1px solid var(--border); background: #070A12; color: var(--text); font-size: 1.05rem; font-variant-numeric: tabular-nums; }
.preset-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 16px; }
.preset-btn { padding: 8px; border-radius: 8px; border: 1px solid var(--border); background: rgba(255, 255, 255, 0.04); color: var(--text); cursor: pointer; font-weight: 600; }
.preset-btn:hover { border-color: var(--gold); color: var(--gold); }
.calc-note { font-size: 0.8rem; color: var(--muted); margin: 8px 0 0; }
.stats-strip { border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); background: var(--bg-alt); padding: 24px 0; }
.stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; text-align: center; }
.stat-val { display: block; font-size: 1.35rem; font-weight: 800; color: var(--gold); font-variant-numeric: tabular-nums; }
.stat-lbl { font-size: 0.85rem; color: var(--muted); }
.section { padding: 64px 0; }
.section-alt { background: var(--bg-alt); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); }
.section-head { text-align: center; max-width: 680px; margin: 0 auto 38px; }
.section-head h2 { font-size: 2rem; margin: 0 0 10px; }
.section-head p { color: var(--muted); margin: 0; }
.card-grid { display: grid; gap: 20px; }
.four-col { grid-template-columns: repeat(4, 1fr); }
.three-col { grid-template-columns: repeat(3, 1fr); }
.info-card { background: var(--card); border: 1px solid var(--border); border-radius: 12px; padding: 22px; }
.info-card h3 { margin: 8px 0; }
.info-card p { color: var(--muted); margin: 0; font-size: 0.95rem; }
.phase { color: var(--gold); font-size: 0.82rem; font-weight: 700; }
.token-panel { max-width: 760px; margin: 0 auto; background: var(--card); border: 1px solid var(--border); border-radius: 12px; padding: 26px; }
.token-row { display: flex; justify-content: space-between; font-weight: 600; margin: 14px 0 6px; font-variant-numeric: tabular-nums; }
.token-row:first-child { margin-top: 0; }
.bar { height: 10px; background: rgba(255, 255, 255, 0.08); border-radius: 999px; overflow: hidden; }
.fill { height: 100%; background: linear-gradient(90deg, var(--gold), var(--emerald)); border-radius: 999px; }
.faq-list { max-width: 780px; margin: 0 auto; display: grid; gap: 12px; }
.faq-item { background: var(--card); border: 1px solid var(--border); border-radius: 12px; overflow: hidden; }
.faq-question { width: 100%; text-align: left; background: transparent; color: var(--text); border: 0; padding: 18px; font-size: 1rem; font-weight: 700; cursor: pointer; }
.faq-answer { display: none; padding: 0 18px 18px; color: var(--muted); }
.faq-answer p { margin: 0; }
.faq-item.open .faq-answer { display: block; }
.site-footer { border-top: 1px solid var(--border); padding: 32px 0; font-size: 0.9rem; color: var(--muted); }
.footer-inner { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 16px; align-items: center; }
.disclaimer { max-width: 560px; margin: 0; font-size: 0.82rem; }
@media (max-width: 900px) {
  .hero-grid, .four-col, .three-col, .stats-grid { grid-template-columns: 1fr; }
  .menu-toggle { display: inline-block; }
  .nav-links { display: none; position: absolute; top: 62px; left: 0; right: 0; background: #0B101B; flex-direction: column; padding: 16px 24px; border-bottom: 1px solid var(--border); }
  .nav-links.open { display: flex; }
}
'@

$coinJs = @'
document.addEventListener('DOMContentLoaded', () => {
  const REFERENCE_PRICE_USD = 0.25;
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const usdInput = document.getElementById('usdInput');
  const jfcInput = document.getElementById('jfcInput');
  if (usdInput && jfcInput) {
    usdInput.addEventListener('input', () => {
      const usd = parseFloat(usdInput.value);
      jfcInput.value = Number.isFinite(usd) && usd >= 0 ? (usd / REFERENCE_PRICE_USD).toFixed(2) : '';
    });
    jfcInput.addEventListener('input', () => {
      const jfc = parseFloat(jfcInput.value);
      usdInput.value = Number.isFinite(jfc) && jfc >= 0 ? (jfc * REFERENCE_PRICE_USD).toFixed(2) : '';
    });
    document.querySelectorAll('.preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const usd = parseFloat(btn.getAttribute('data-usd'));
        if (Number.isFinite(usd)) {
          usdInput.value = usd;
          jfcInput.value = (usd / REFERENCE_PRICE_USD).toFixed(2);
        }
      });
    });
  }

  const copyBtn = document.getElementById('copyContractBtn');
  const contractEl = document.getElementById('contractAddress');
  const copyStatus = document.getElementById('copyStatus');
  if (copyBtn && contractEl && copyStatus) {
    copyBtn.addEventListener('click', async () => {
      const text = contractEl.textContent.trim();
      let copied = false;
      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(text);
          copied = true;
        } catch (err) {
          copied = false;
        }
      }
      if (!copied) {
        const helper = document.createElement('textarea');
        helper.value = text;
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        try {
          copied = document.execCommand('copy');
        } catch (err) {
          copied = false;
        }
        document.body.removeChild(helper);
      }
      copyStatus.textContent = copied ? 'Contract address copied to clipboard.' : 'Copy failed — please select and copy manually.';
      setTimeout(() => { copyStatus.textContent = ''; }, 3000);
    });
  }

  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const open = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
  });
});
'@

$utf8NoBom = New-Object System.Text.UTF8Encoding $false
[System.IO.File]::WriteAllText((Join-Path $base "index.html"), $rootHtml, $utf8NoBom)
[System.IO.File]::WriteAllText((Join-Path $coin "index.html"), $coinHtml, $utf8NoBom)
[System.IO.File]::WriteAllText((Join-Path $coin "styles.css"), $coinCss, $utf8NoBom)
[System.IO.File]::WriteAllText((Join-Path $coin "script.js"), $coinJs, $utf8NoBom)

Write-Host "Success! All JFC Coin files saved in: $coin" -ForegroundColor Green
explorer.exe $base