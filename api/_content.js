// ПРИВАТНЫЙ КОНТЕНТ ROBRUN и 5РП. Отдаётся только по действующему токену (api/content.js), в страницу не попадает.
// Репо с этим файлом должен быть ПРИВАТНЫМ. Правишь тактики/клипы — правь здесь.

const ROBRUN_SKELETON = `
<div class="hero" style="position:relative;overflow:hidden;padding:0;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center">
  <!-- CINEMATIC BG LAYERS -->
  <div class="hero-bg"></div>
  <div class="hero-grid"></div>
  <canvas id="hero-canvas" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;opacity:.6"></canvas>

  <!-- SCANLINES -->
  <div style="position:absolute;inset:0;z-index:1;pointer-events:none;background:repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,.08) 2px,rgba(0,0,0,.08) 4px);animation:scanMove 8s linear infinite"></div>

  <!-- VIGNETTE -->
  <div style="position:absolute;inset:0;z-index:1;pointer-events:none;background:radial-gradient(ellipse at 50% 50%,transparent 40%,rgba(0,0,0,.7) 100%)"></div>

  <!-- CORNER DECORATIONS -->
  <div class="hero-corner tl"></div>
  <div class="hero-corner tr"></div>
  <div class="hero-corner bl"></div>
  <div class="hero-corner br"></div>

  <!-- FLOATING CHIPS -->
  <div class="float-chip fc1">🎲</div>
  <div class="float-chip fc2">💎</div>
  <div class="float-chip fc3">🃏</div>
  <div class="float-chip fc4">♠</div>
  <div class="float-chip fc5">🎰</div>
  <div class="float-chip fc6">♣</div>

  <!-- CONTENT -->
  <div style="position:relative;z-index:2;text-align:center;padding:3rem 1rem;width:100%;max-width:900px">
    <div class="h-badge" style="animation:fu .4s ease both">🔒 Приват · by kssen_5rp</div>

    <div class="glitch-wrap" style="margin-bottom:.8rem">
      <h1 class="glitch-title" data-text="ROBRUN CASINO">ROBRUN CASINO</h1>
    </div>

    <div class="hero-sub-line">
      <span class="type-text" id="type-txt"></span><span class="type-cursor">|</span>
    </div>

    <div class="hero-divider"></div>

    <div class="cinematic-stats">
      <div class="cs-item">
        <div class="cs-num" data-target="79">0</div>
        <div class="cs-label">фишек на входе</div>
        <div class="cs-sub">фишками по 5К</div>
      </div>
      <div class="cs-sep">→</div>
      <div class="cs-item cs-highlight">
        <div class="cs-num" data-target="3000">0</div>
        <div class="cs-label">фишек на выходе</div>
        <div class="cs-sub">фишками по 5К</div>
      </div>
      <div class="cs-sep">×</div>
      <div class="cs-item">
        <div class="cs-num cs-x">×20</div>
        <div class="cs-label">к банкролу</div>
        <div class="cs-sub">за одну сессию</div>
      </div>
    </div>

    <div class="money-counter">
      <span class="mc-label">ИТОГО ПОДНЯТО:</span>
      <span class="mc-num" id="mc-num">0</span>
      <span class="mc-currency">МОНЕТ</span>
    </div>

    <div class="hero-btns" style="margin-top:2rem">
      <a href="#tactic" class="btn-s">Смотреть тактику ↓</a>
    </div>
  </div>

  <div class="scale-section fadein">
    <div class="scale-stitle">📈 Масштабирование фишки под баланс</div>
    <div class="scale-grid">
      <div class="sc-card">
        <div class="sc-bal">от 100 000</div>
        <div class="sc-chip">5,000</div>
        <div class="sc-tac">Тактика 1 · 8 фишек</div>
        <div class="sc-note">40K / прокрут. 0: +28ф · лучший: 2,8: +14ф</div>
      </div>
      <div class="sc-card">
        <div class="sc-bal">от 300 000</div>
        <div class="sc-chip">5,000</div>
        <div class="sc-tac">Тактика 2 · 15 фишек</div>
        <div class="sc-note">75K / прокрут. 0: +57ф · лучший: 2,8: +18ф</div>
      </div>
      <div class="sc-card">
        <div class="sc-bal">от 500 000</div>
        <div class="sc-chip">5,000</div>
        <div class="sc-tac">Тактика 3 · 24 фишки</div>
        <div class="sc-note">120K / прокрут. 0: +84ф · лучший: 2,4,8: +24ф</div>
      </div>
      <div class="sc-card sc-mega">
        <div class="sc-bal">от 1 000 000</div>
        <div class="sc-chip">25,000</div>
        <div class="sc-tac">Тактика 2 · 15 фишек</div>
        <div class="sc-note">375K / прокрут. Схема не меняется, номинал ×5.</div>
      </div>
      <div class="sc-card sc-mega">
        <div class="sc-bal">от 3 000 000</div>
        <div class="sc-chip">50,000</div>
        <div class="sc-tac">Тактика 2 · 15 фишек</div>
        <div class="sc-note">750K / прокрут. Контроль серии проигрышей строже.</div>
      </div>
      <div class="sc-card sc-mega" style="border-color:rgba(245,158,11,.55)!important;background:rgba(245,158,11,.09)!important">
        <div class="sc-bal">от 7 000 000</div>
        <div class="sc-chip">100,000 × 2</div>
        <div class="sc-tac">Тактика 3 · 2 фишки на каждую позицию</div>
        <div class="sc-note">Те же 9 позиций тактики 3, но ×2 фишки 100K на каждой. ~1.8КК / прокрут.</div>
      </div>
    </div>
  </div>
</div>

<hr class="d">

<div class="wrap fadein" id="tactic">
  <div class="sl">История</div><div class="st">Как это было</div>
  <div class="story-card fadein"><h3>Старт</h3><p>Зашёл с <strong>79 фишками по 5 000 монет</strong>. Капитал: <span class="chip-t">≈ 395 000 монет</span>. Задача — не лудить всё сразу, работать строго по системе.</p></div>
  <div class="story-card fadein"><h3>Схема прокрута</h3><p>Каждый спин — ноль всегда закрыт <strong>от 1 фишки</strong>. Основная ставка на сектор <strong>1st 12</strong> (1–12) + каре и сплиты. Горячий цикл — <strong>до 4 фишек на сектор</strong>.</p></div>
  <div class="story-card fadein"><h3>Итог</h3><p>Вышел с <strong>150 фишками по 100 000 монет = 15 000 000 монет</strong>. Контроль ставки в серии проигрышей, закрытый ноль, выход при +40%.</p></div>
  <div class="bt fadein">
    <div class="bth"><span>Ставка</span><span>Описание</span><span style="text-align:right">Выплата</span></div>
    <div class="btr"><div class="bchips"><div class="bc bc-gr">1</div></div><div class="bdesc"><strong>Ноль (0)</strong> — каждый прокрут, обязательно</div><div class="bodds">×35</div></div>
    <div class="btr"><div class="bchips"><div class="bc bc-pu">3</div></div><div class="bdesc"><strong>1st 12</strong> (1–12) — базово: 2 фишки, Тактика 2: 3, Тактика 3: 4</div><div class="bodds">×2</div></div>
    <div class="btr"><div class="bchips"><div class="bc bc-rd">1</div></div><div class="bdesc"><strong>Corner bet</strong> (угол 4 чисел: 2–3–5–6 и 7–8–10–11) — 1–2 фишки</div><div class="bodds">×8</div></div>
  </div>
</div>

<hr class="d">

<div class="wrap fadein">
  <div class="sl">Схема</div><div class="st">Куда ставить — наглядно</div>
  <div class="ss">Фишки стоят ровно по позициям стола. Переключай тактику — стол и расчёт обновляются.</div>

  <div style="display:flex;align-items:flex-start;gap:.7rem;background:rgba(255,255,255,.04);border:1px solid rgba(200,200,200,.13);border-left:3px solid #c0c0c0;border-radius:0 10px 10px 0;padding:.75rem 1rem;margin-bottom:1.2rem">
    <span style="font-size:1.3rem;line-height:1;flex-shrink:0">🧊</span>
    <div>
      <div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.8px;color:#e0e0e0;margin-bottom:.25rem">Выбор сектора — холодная зона</div>
      <div style="font-size:12px;color:#888;line-height:1.65">Смотри на последние 4 прокрута — если сектор <strong style="color:#d0d0d0">не выпадал подряд 4 раза</strong>, он становится приоритетным для перекрытия. Добавляй на него <strong style="color:#d0d0d0">+1 фишку сверх базы</strong> максимум на 4 прокрута. Зашло — возвращаешься к базе.<br><strong style=\"color:#d0d0d0\">Стоп-правило:</strong> не зашло за 4 прокрута (сектор молчит уже 8+ подряд) — снимаешь добавку и на этот сектор больше не догоняешь до конца сессии. Играешь только базу. Новую добавку можно поставить на другой сектор, который молчит 4+ подряд, но не больше одной добавки за раз.<br><strong style=\"color:#d0d0d0\">Странная серия:</strong> если стол в мотеле Ленни выдаёт непонятное — например 3-й сектор подряд без остановки — не лезь в серию и не добавляй фишки. Пауза 2–3 прокрута или перезаход в мотель, потом снова с базы. Ноль из базы не снимай — он стоит каждый прокрут.<br><strong style=\"color:#d0d0d0\">Расстановка под сектор:</strong> стол ниже переключается кнопками «Сектор 1 / 2 / 3» — фишки стоят так же, только на нужной дюжине.</div>
    </div>
  </div>

  <!-- TACTIC TABS -->
  <div class="tac-tabs-row">
    <button class="tac-tab on" onclick="showSchemeTac(0,this)">Тактика 1 · 8ф</button>
    <button class="tac-tab" onclick="showSchemeTac(1,this)">Тактика 2 · 15ф</button>
    <button class="tac-tab" onclick="showSchemeTac(2,this)">Тактика 3 · 24ф</button>
  </div>

  <!-- TAC 1 -->
  <div class="scheme-panel on" id="sp0">
    <div class="table-scene">
      <div class="table-3d" id="sp0-wrap">
        <div class="board-total-badge">Ставка: <strong>40 000</strong> (8 × 5K)</div>
        <div class="t3d-title">12S · ТАКТИКА 1 — БАЗОВОЕ ПОКРЫТИЕ (8 ФИШЕК)</div>
        <div id="sp0-grid"></div>
        <div id="sp0-drow"></div>
        <div id="sp0-orow"></div>
      </div>
    </div>
    <div class="tac-desc">
      <div class="tac-row"><span class="chip-dot cd-gr"></span><strong>Ноль (0)</strong> — 1 фишка (по центру 0) · ×35</div>
      <div class="tac-row"><span class="chip-dot cd-red"></span><strong>Каре 2–3–5–6</strong> — 1 фишка (строго по центру 2, 3, 5, 6) · ×8</div>
      <div class="tac-row"><span class="chip-dot cd-red"></span><strong>Каре 7–8–10–11</strong> — 1 фишка (строго по центру 7, 8, 10, 11) · ×8</div>
      <div class="tac-row"><span class="chip-dot cd-pu"></span><strong>1st 12</strong> (1–12) — 2 фишки · ×2</div>
      <div class="tac-row"><span class="chip-dot cd-blue"></span><strong>1 to 18</strong> — 1 фишка · ×1</div>
      <div class="tac-row"><span class="chip-dot cd-blue"></span><strong>EVEN</strong> — 1 фишка · ×1</div>
      <div class="tac-row"><span class="chip-dot cd-teal"></span><strong>Средняя колонна</strong> (2 to 1: 2, 5, 8…35) — 1 фишка · ×2</div>
      <div class="tac-note">8 фишек / прокрут · вход от 100 000 · 0: +28 · лучший: 2,8: +14</div>
    </div>
    <div class="profit-section">
      <div class="profit-title">📊 Профит по числу · Тактика 1 · 8 фишек / прокрут</div>
      <div id="pmap0"></div>
    </div>
  </div>

  <!-- TAC 2 -->
  <!--@sp1-->

  <!-- TAC 3 -->
  <!--@sp2-->

  <div class="arrows" style="margin-top:1.4rem">
    <div class="arr"><span class="ai">🟡</span><span>Ноль (0) — <strong>1–3 фишки каждый прокрут, никогда не убирать.</strong> Залёт = ×35</span></div>
    <div class="arr"><span class="ai">🟣</span><span>Сектор 1st 12 (1–12) — <strong>Тактика 1: 2 фишки, Тактика 2: 3 фишки, Тактика 3: 4 фишки</strong></span></div>
    <div class="arr"><span class="ai">🔴</span><span>Corner bet (2–3–5–6 и 7–8–10–11) — <strong>по центру 4 чисел.</strong> Залёт = ×8 + ×2 от сектора</span></div>
    <div class="arr"><span class="ai">🟠</span><span>Split (1–4 и 9–12) — <strong>фишка на границе двух чисел = ×17</strong></span></div>
    <div class="arr"><span class="ai">📌</span><span>Прогрессия: <strong>1 фишка → попал → 3 фишки → выход. Больше ×3 не ставить</strong></span></div>
  </div>
  <div class="tgrid fadein">
    <div class="tc"><div class="tc-n">1</div><h3>Ноль всегда закрыт</h3><p>Каждый спин — <strong>минимум 1 фишка на 0</strong>. ×35 перекрывает серию проигрышей.</p></div>
    <div class="tc"><div class="tc-n">2</div><h3>Один сектор</h3><p>Работаешь с <strong>одним сектором</strong>. Выбираешь тот, где за 5 прокрутов не было попадания.</p></div>
    <div class="tc"><div class="tc-n">3</div><h3>Прогрессия ×3</h3><p><strong>1 фишка</strong> обычно. Попал — следующий <strong>3 фишки</strong>, потом возврат к 1.</p></div>
    <div class="tc"><div class="tc-n">4</div><h3>Corner + Split</h3><p>Corner = <strong>×8</strong>. Split = <strong>×17</strong>. Комбо с сектором даёт максимальное покрытие.</p></div>
    <div class="tc"><div class="tc-n">5</div><h3>Стоп-лосс 30%</h3><p>Слил <strong>30% банка</strong> — выходишь. При <strong>+40%</strong> — фиксируй и выходи.</p></div>
    <div class="tc"><div class="tc-n">6</div><h3>Смена стола</h3><p><strong>3 проигрыша подряд</strong> — смени стол. Новый вход = новый RNG-цикл.</p></div>
  </div>
</div>

<hr class="d">



<hr class="d">

<div class="wrap fadein" id="tracker">
  <div class="stag">Трекер сессии</div>
  <h2 class="st">Веди сессию — трекер подскажет, что делать</h2>
  <div class="ss">Нажимай выпавшие числа. Трекер считает профит по твоей расстановке и сам подсказывает по правилам: холодный сектор, стоп-лосс, смена стола.</div>
  <div class="trk" id="trk"></div>
</div>

<hr class="d">

<!-- ══ BANKROLL GUIDE ══ -->
<!--@bankroll-->


  <!--@vip-review-->


`;

const ROBRUN_SLOTS = {
  "sp1": `<div class="scheme-panel" id="sp1">
    <div class="table-scene">
      <div class="table-3d" id="sp1-wrap">
        <div class="board-total-badge">Ставка: <strong>75 000</strong> (15 × 5K)</div>
        <div class="t3d-title">12S · ТАКТИКА 2 — АГРЕССИВНОЕ ПОКРЫТИЕ (15 ФИШЕК)</div>
        <div id="sp1-grid"></div>
        <div id="sp1-drow"></div>
        <div id="sp1-orow"></div>
      </div>
    </div>
    <div class="tac-desc">
      <div class="tac-row"><span class="chip-dot cd-gr"></span><strong>Ноль (0)</strong> — 2 фишки (по центру 0) · ×35</div>
      <div class="tac-row"><span class="chip-dot cd-gold"></span><strong>Сплит 1–4</strong> — 1 фишка (по центру между 1 и 4) · ×17</div>
      <div class="tac-row"><span class="chip-dot cd-red"></span><strong>Каре 2–3–5–6</strong> — 1 фишка (строго по центру 2, 3, 5, 6) · ×8</div>
      <div class="tac-row"><span class="chip-dot cd-gold"></span><strong>Сплит 9–12</strong> — 1 фишка (по центру между 9 и 12) · ×17</div>
      <div class="tac-row"><span class="chip-dot cd-red"></span><strong>Каре 7–8–10–11</strong> — 1 фишка (строго по центру 7, 8, 10, 11) · ×8</div>
      <div class="tac-row"><span class="chip-dot cd-pu"></span><strong>1st 12</strong> (1–12) — 3 фишки · ×2</div>
      <div class="tac-row"><span class="chip-dot cd-blue"></span><strong>1 to 18</strong> — 2 фишки · ×1</div>
      <div class="tac-row"><span class="chip-dot cd-blue"></span><strong>EVEN</strong> — 2 фишки · ×1</div>
      <div class="tac-row"><span class="chip-dot cd-teal"></span><strong>Средняя колонна</strong> (2 to 1: 2, 5, 8…35) — 2 фишки · ×2</div>
      <div class="tac-note">15 фишек / прокрут · вход от 300 000 · 0: +57 · лучший: 2,8: +18</div>
    </div>
    <div class="profit-section">
      <div class="profit-title">📊 Профит по числу · Тактика 2 · 15 фишек / прокрут</div>
      <div id="pmap1"></div>
    </div>
  </div>`,
  "sp2": `<div class="scheme-panel" id="sp2">
    <div class="table-scene">
      <div class="table-3d" id="sp2-wrap">
        <div class="board-total-badge">Ставка: <strong>120 000</strong> (24 × 5K)</div>
        <div class="t3d-title">12S · ТАКТИКА 3 — МАКСИМАЛЬНОЕ ПОКРЫТИЕ (24 ФИШЕК)</div>
        <div id="sp2-grid"></div>
        <div id="sp2-drow"></div>
        <div id="sp2-orow"></div>
      </div>
    </div>
    <div class="tac-desc">
      <div class="tac-row"><span class="chip-dot cd-gr"></span><strong>Ноль (0)</strong> — 3 фишки (по центру 0) · ×35</div>
      <div class="tac-row"><span class="chip-dot cd-gold"></span><strong>Сплит 1–4</strong> — 2 фишки (по центру между 1 и 4) · ×17</div>
      <div class="tac-row"><span class="chip-dot cd-red"></span><strong>Каре 2–3–5–6</strong> — 2 фишки (строго по центру 2, 3, 5, 6) · ×8</div>
      <div class="tac-row"><span class="chip-dot cd-gold"></span><strong>Сплит 9–12</strong> — 2 фишки (по центру между 9 и 12) · ×17</div>
      <div class="tac-row"><span class="chip-dot cd-red"></span><strong>Каре 7–8–10–11</strong> — 2 фишки (строго по центру 7, 8, 10, 11) · ×8</div>
      <div class="tac-row"><span class="chip-dot cd-pu"></span><strong>1st 12</strong> (1–12) — 4 фишки · ×2</div>
      <div class="tac-row"><span class="chip-dot cd-blue"></span><strong>1 to 18</strong> — 3 фишки · ×1</div>
      <div class="tac-row"><span class="chip-dot cd-blue"></span><strong>EVEN</strong> — 3 фишки · ×1</div>
      <div class="tac-row"><span class="chip-dot cd-teal"></span><strong>Средняя колонна</strong> (2 to 1: 2, 5, 8…35) — 3 фишки · ×2</div>
      <div class="tac-note">24 фишки / прокрут · вход от 500 000 · 0: +84 · лучший: 2,4,8: +24</div>
    </div>
    <div class="profit-section">
      <div class="profit-title">📊 Профит по числу · Тактика 3 · 24 фишки / прокрут</div>
      <div id="pmap2"></div>
    </div>
  </div>`,
  "bankroll": `<div class="wrap fadein" id="bankroll">
  <div class="sl">По банкролу</div>
  <div class="st">Какую фишку ставить — зависит от баланса</div>
  <div class="ss">1 фишка = 5 000 монет. Тактика и номинал подбираются под текущий баланс. Не прыгай выше своей зоны.</div>

  <div class="br-grid">

    <div class="br-card br-t1">
      <div class="br-badge">от 100 000</div>
      <div class="br-top">
        <div class="br-chip ch-5k">5K</div>
        <div class="br-info">
          <div class="br-tac">Тактика 1</div>
          <div class="br-chip-label">Фишка 5 000 монет</div>
        </div>
      </div>
      <div class="br-bets">
        <div class="br-bet"><span class="brd brd-g">0</span>Ноль — 1 фишка · ×35</div>
        <div class="br-bet"><span class="brd brd-o">C</span>Каре 2–3–5–6 — 1 фишка · ×8</div>
        <div class="br-bet"><span class="brd brd-o">C</span>Каре 7–8–10–11 — 1 фишка · ×8</div>
        <div class="br-bet"><span class="brd brd-p">12</span>1st 12 — 2 фишки · ×2</div>
        <div class="br-bet"><span class="brd brd-b">1-18</span>1 to 18 — 1 фишка · ×1</div>
        <div class="br-bet"><span class="brd brd-b">EVN</span>Even — 1 фишка · ×1</div>
        <div class="br-bet"><span class="brd brd-t">2:1</span>Средняя колонна — 1 фишка · ×2</div>
      </div>
      <div class="br-note">8 фишек × 5K = 40 000 / прокрут. 0: +28ф · 2,8: +14ф</div>
    </div>

    <div class="br-card br-t2">
      <div class="br-badge">от 300 000</div>
      <div class="br-top">
        <div class="br-chip ch-5k">5K</div>
        <div class="br-info">
          <div class="br-tac">Тактика 2</div>
          <div class="br-chip-label">Фишка 5 000 монет</div>
        </div>
      </div>
      <div class="br-bets">
        <div class="br-bet"><span class="brd brd-g">0</span>Ноль — 2 фишки · ×35</div>
        <div class="br-bet"><span class="brd brd-y">S</span>Сплит 1–4 — 1 фишка · ×17</div>
        <div class="br-bet"><span class="brd brd-o">C</span>Каре 2–3–5–6 — 1 фишка · ×8</div>
        <div class="br-bet"><span class="brd brd-y">S</span>Сплит 9–12 — 1 фишка · ×17</div>
        <div class="br-bet"><span class="brd brd-o">C</span>Каре 7–8–10–11 — 1 фишка · ×8</div>
        <div class="br-bet"><span class="brd brd-p">12</span>1st 12 — 3 фишки · ×2</div>
        <div class="br-bet"><span class="brd brd-b">1-18</span>1 to 18 — 2 фишки · ×1</div>
        <div class="br-bet"><span class="brd brd-b">EVN</span>Even — 2 фишки · ×1</div>
        <div class="br-bet"><span class="brd brd-t">2:1</span>Средняя колонна — 2 фишки · ×2</div>
      </div>
      <div class="br-note">15 фишек × 5K = 75 000 / прокрут. 0: +57ф · 2,8: +18ф</div>
    </div>

    <div class="br-card br-t3">
      <div class="br-badge">от 500 000</div>
      <div class="br-top">
        <div class="br-chip ch-5k">5K</div>
        <div class="br-info">
          <div class="br-tac">Тактика 3</div>
          <div class="br-chip-label">Фишка 5 000 монет</div>
        </div>
      </div>
      <div class="br-bets">
        <div class="br-bet"><span class="brd brd-g">0</span>Ноль — 3 фишки · ×35</div>
        <div class="br-bet"><span class="brd brd-y">S</span>Сплит 1–4 — 2 фишки · ×17</div>
        <div class="br-bet"><span class="brd brd-o">C</span>Каре 2–3–5–6 — 2 фишки · ×8</div>
        <div class="br-bet"><span class="brd brd-y">S</span>Сплит 9–12 — 2 фишки · ×17</div>
        <div class="br-bet"><span class="brd brd-o">C</span>Каре 7–8–10–11 — 2 фишки · ×8</div>
        <div class="br-bet"><span class="brd brd-p">12</span>1st 12 — 4 фишки · ×2</div>
        <div class="br-bet"><span class="brd brd-b">1-18</span>1 to 18 — 3 фишки · ×1</div>
        <div class="br-bet"><span class="brd brd-b">EVN</span>Even — 3 фишки · ×1</div>
        <div class="br-bet"><span class="brd brd-t">2:1</span>Средняя колонна — 3 фишки · ×2</div>
      </div>
      <div class="br-note">24 фишки × 5K = 120 000 / прокрут. 0: +84ф · 2,4,8: +24ф</div>
    </div>

    <div class="br-card br-vip1">
      <div class="br-badge br-badge-gold">от 1 000 000</div>
      <div class="br-top">
        <div class="br-chip ch-25k">25K</div>
        <div class="br-info">
          <div class="br-tac">Тактика 2</div>
          <div class="br-chip-label">Фишка 25 000 монет</div>
        </div>
      </div>
      <div class="br-bets">
        <div class="br-bet"><span class="brd brd-g">0</span>Ноль — 2 фишки · ×35</div>
        <div class="br-bet"><span class="brd brd-y">S</span>Сплиты 1–4 и 9–12 — по 1 · ×17</div>
        <div class="br-bet"><span class="brd brd-o">C</span>Каре 2–3–5–6 и 7–8–10–11 — по 1 · ×8</div>
        <div class="br-bet"><span class="brd brd-p">12</span>1st 12 — 3 фишки · ×2</div>
        <div class="br-bet"><span class="brd brd-b">1-18</span>1 to 18 + Even — по 2 · ×1</div>
        <div class="br-bet"><span class="brd brd-t">2:1</span>Средняя колонна — 2 фишки · ×2</div>
      </div>
      <div class="br-note">15 фишек × 25K = 375 000 / прокрут. 0: +57ф (+1 425 000)</div>
    </div>

    <div class="br-card br-vip2">
      <div class="br-badge br-badge-gold">от 3 000 000</div>
      <div class="br-top">
        <div class="br-chip ch-50k">50K</div>
        <div class="br-info">
          <div class="br-tac">Тактика 2</div>
          <div class="br-chip-label">Фишка 50 000 монет</div>
        </div>
      </div>
      <div class="br-bets">
        <div class="br-bet"><span class="brd brd-g">0</span>Ноль — 2 фишки · ×35</div>
        <div class="br-bet"><span class="brd brd-y">S</span>Сплиты 1–4 и 9–12 — по 1 · ×17</div>
        <div class="br-bet"><span class="brd brd-o">C</span>Каре 2–3–5–6 и 7–8–10–11 — по 1 · ×8</div>
        <div class="br-bet"><span class="brd brd-p">12</span>1st 12 — 3 фишки · ×2</div>
        <div class="br-bet"><span class="brd brd-b">1-18</span>1 to 18 + Even — по 2 · ×1</div>
        <div class="br-bet"><span class="brd brd-t">2:1</span>Средняя колонна — 2 фишки · ×2</div>
      </div>
      <div class="br-note">15 фишек × 50K = 750 000 / прокрут. 0: +57ф (+2 850 000)</div>
    </div>

    <div class="br-card br-whale">
      <div class="br-badge br-badge-pu">от 7 000 000</div>
      <div class="br-top">
        <div class="br-chip ch-100k">100K</div>
        <div class="br-info">
          <div class="br-tac">Тактика 3 × 2 фишки</div>
          <div class="br-chip-label">Фишка 100 000 монет</div>
        </div>
      </div>
      <div class="br-bets">
        <div class="br-bet"><span class="brd brd-g">0</span>Ноль — макс 2 фишки · ×35</div>
        <div class="br-bet"><span class="brd brd-y">S</span>Сплит 1–4 — 2 фишки · ×17</div>
        <div class="br-bet"><span class="brd brd-o">C</span>Каре 2–3–5–6 — 2 фишки · ×8</div>
        <div class="br-bet"><span class="brd brd-y">S</span>Сплит 9–12 — 2 фишки · ×17</div>
        <div class="br-bet"><span class="brd brd-o">C</span>Каре 7–8–10–11 — 2 фишки · ×8</div>
        <div class="br-bet"><span class="brd brd-p">12</span>1st 12 — 2 фишки · ×2</div>
        <div class="br-bet"><span class="brd brd-b">1-18</span>1 to 18 — 2 фишки · ×1</div>
        <div class="br-bet"><span class="brd brd-b">EVN</span>Even — 2 фишки · ×1</div>
        <div class="br-bet"><span class="brd brd-t">2:1</span>Средняя колонна — 2 фишки · ×2</div>
      </div>
      <div class="br-note">⚠ Макс 2 фишки / позиция. 18ф × 100K = 1 800 000 / прокрут</div>
    </div>

  </div>

  <!-- шкала прогрессии -->
  <div class="br-scale fadein">
    <div class="br-scale-title">Шкала роста</div>
    <div class="br-scale-row">
      <div class="br-scale-item"><div class="brs-dot brs-1"></div><div class="brs-val">100K</div><div class="brs-lbl">Т1 · 5K · 8ф</div></div>
      <div class="br-scale-arrow">→</div>
      <div class="br-scale-item"><div class="brs-dot brs-2"></div><div class="brs-val">300K</div><div class="brs-lbl">Т2 · 5K · 15ф</div></div>
      <div class="br-scale-arrow">→</div>
      <div class="br-scale-item"><div class="brs-dot brs-3"></div><div class="brs-val">500K</div><div class="brs-lbl">Т3 · 5K · 24ф</div></div>
      <div class="br-scale-arrow">→</div>
      <div class="br-scale-item"><div class="brs-dot brs-4"></div><div class="brs-val">1КК</div><div class="brs-lbl">Т2 · 25K · 15ф</div></div>
      <div class="br-scale-arrow">→</div>
      <div class="br-scale-item"><div class="brs-dot brs-5"></div><div class="brs-val">3КК</div><div class="brs-lbl">Т2 · 50K · 15ф</div></div>
      <div class="br-scale-arrow">→</div>
      <div class="br-scale-item"><div class="brs-dot brs-6"></div><div class="brs-val">7КК</div><div class="brs-lbl">Т3×2 · 100K</div></div>
    </div>
  </div>
</div>`,
  "vip-review": `<div class="vip-review-section" id="vip-review" style="display:none">
    <div class="sl">VIP</div>
    <div class="st">Личный разбор с создателем</div>
    <div class="vip-review-card">
      <span class="vip-crown">👑</span>
      <div class="vip-review-title">Личный разбор с <em>создателем</em></div>
      <p class="vip-review-sub">Демо-сессия 1 на 1 — разберём твой стиль игры, ошибки, маршрут фарма и оптимальный тайминг под твой баланс. Живой голосовой разбор в Discord.</p>
      <ul class="vip-bullets">
        <li>Анализ твоей последней сессии — где слил и почему</li>
        <li>Индивидуальная схема ставок под твой текущий банкрол</li>
        <li>Разбор маршрута фарма и точек входа в катку</li>
        <li>Ответы на любые вопросы по механике и PvP</li>
        <li>Запись сессии — можешь пересматривать</li>
      </ul>
      <a href="#" class="dc-btn" id="dc-btn" onclick="return openDiscordDM(event)">
        <svg viewBox="0 0 24 24"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.001.022.015.04.034.051a19.9 19.9 0 0 0 5.993 3.03.077.077 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.11 13.11 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/></svg>
        Записаться на разбор — Discord
      </a>
      <div class="dc-hint">Discord: <b>zxkssen</b> · по клику скопируется готовый текст — вставь его в личку и допиши свои данные</div>
    </div>
  </div>`
};

const RP5_SKELETON = `
<div class="hero" style="position:relative;overflow:hidden;padding:0;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center">
  <div class="hero-bg"></div>
  <div class="hero-grid"></div>
  <canvas id="hero-canvas-5" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;opacity:.6"></canvas>
  <div style="position:absolute;inset:0;z-index:1;pointer-events:none;background:repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,.08) 2px,rgba(0,0,0,.08) 4px);animation:scanMove 8s linear infinite"></div>
  <div style="position:absolute;inset:0;z-index:1;pointer-events:none;background:radial-gradient(ellipse at 50% 50%,transparent 40%,rgba(0,0,0,.7) 100%)"></div>
  <div class="hero-corner tl"></div>
  <div class="hero-corner tr"></div>
  <div class="hero-corner bl"></div>
  <div class="hero-corner br"></div>
  <div class="float-chip fc1">🎬</div>
  <div class="float-chip fc2">🚗</div>
  <div class="float-chip fc3">💸</div>
  <div class="float-chip fc4">🏙️</div>
  <div class="float-chip fc5">🚔</div>
  <div class="float-chip fc6">🎥</div>

  <div style="position:relative;z-index:2;text-align:center;padding:3rem 1rem;width:100%;max-width:900px">
    <div class="h-badge" style="animation:fu .4s ease both">🔒 Приват · by kssen_5rp</div>
    <div class="glitch-wrap" style="margin-bottom:.8rem">
      <h1 class="glitch-title" data-text="ПРИВАТКА 5РП">ПРИВАТКА 5РП</h1>
    </div>
    <div class="hero-sub-line">
      <span class="type-text" id="type-txt-5"></span><span class="type-cursor">|</span>
    </div>
    <div class="hero-divider"></div>
    <div class="cinematic-stats">
      <div class="cs-item"><div class="cs-num">🎬</div><div class="cs-label">клипы с разбором</div><div class="cs-sub">всё важное по 5РП</div></div>
      <div class="cs-sep">+</div>
      <div class="cs-item cs-highlight"><div class="cs-num">⚡</div><div class="cs-label">новое по мере выхода</div><div class="cs-sub">зависит от тарифа</div></div>
      <div class="cs-sep">+</div>
      <div class="cs-item"><div class="cs-num">🔒</div><div class="cs-label">закрытый доступ</div><div class="cs-sub">по коду после оплаты</div></div>
    </div>
    <div class="hero-btns" style="margin-top:2rem">
      <a href="#buy" class="btn-p btn-epic">🔓 Получить доступ</a>
      <a href="#inside" class="btn-s">Что внутри ↓</a>
    </div>
  </div>
</div>

<hr class="d">

<div class="wrap fadein" id="inside">
  <div class="sl">Что внутри</div><div class="st">Всё важное для 5РП</div>
  <div class="ss">Клипы с разбором по темам. Лента пополняется — новое выходит по мере записи.</div>
  <div class="tgrid" id="cat-grid"></div>
</div>

<hr class="d">

<div class="wrap fadein" id="clips">
  <div class="sl">Лента</div><div class="st">Клипы</div>
  <div class="ss">Фильтруй по теме. Что доступно именно тебе — зависит от тарифа: закрытые клипы помечены замком.</div>
  <div class="clip-filters" id="clip-filters"></div>
  <div class="clip-grid" id="clip-grid"></div>
  <div class="clip-empty" id="clip-empty" style="display:none">Пока пусто — клипы скоро появятся.</div>
</div>

<hr class="d">

<div class="wrap fadein" id="files">
  <div class="sl">Файлы</div><div class="st">Редуксы, дороги, звуки и не только</div>
  <div class="ss">Файлы для 5РП: трендовые редуксы, текстуры дорог, звуки и конфиги. Что доступно именно тебе — зависит от тарифа, закрытое помечено замком.</div>
  <div class="file-tools"><input class="file-q" id="file-q" type="search" placeholder="Поиск по файлам…" oninput="_fl.q=this.value;renderFiles()"></div>
  <div class="clip-filters" id="file-filters"></div>
  <div class="clip-grid" id="file-grid"></div>
  <div class="file-note">⚠️ Файлы ставишь на свой риск: проверь правила проекта 5РП и сделай копию оригинальных файлов игры перед заменой.</div>
</div>

<hr class="d">

<div class="wrap fadein" id="how">
  <div class="sl">Как это работает</div><div class="st">4 шага до доступа</div>
  <div class="story-card fadein"><h3>1 · Выбери тариф</h3><p>Базовый, Полный или VIP — в начале страницы или в блоке «Доступ». Цена сразу пересчитывается в твою валюту.</p></div>
  <div class="story-card fadein"><h3>2 · Оплати</h3><p>Выбери удобный способ оплаты. Всё идёт через @zxkssen5rp.</p></div>
  <div class="story-card fadein"><h3>3 · Получи код</h3><p>После оплаты напиши в Telegram — проверю и пришлю <strong>10-значный код</strong> под твой тариф.</p></div>
  <div class="story-card fadein"><h3>4 · Введи код</h3><p>Код вводится в окне доступа. Страница откроется, клипы будут в ленте.</p></div>
  <div class="story-card fadein"><h3>❓ Что входит в тарифы</h3><p><strong>Базовый</strong> — архив клипов на момент покупки, без новых. <strong>Полный</strong> — плюс новые клипы 30 дней. <strong>VIP</strong> — новые клипы навсегда, VIP-клипы и личная консультация.</p></div>
  <div class="story-card fadein"><h3>❓ Код не подходит</h3><p>Код одноразовый и привязывается к браузеру, где его ввели. Сменил устройство или код не принимает — напиши в поддержку @zxkssen5rp.</p></div>
</div>

  <!--@vip-review-5rp-->


`;

const RP5_SLOTS = {
  "vip-review-5rp": `<div class="vip-review-section" id="vip-review-5rp" style="display:none">
    <div class="sl">VIP</div>
    <div class="st">Личная консультация с создателем</div>
    <div class="vip-review-card">
      <span class="vip-crown">👑</span>
      <div class="vip-review-title">Личная консультация с <em>создателем</em></div>
      <p class="vip-review-sub">Разговор 1 на 1 в Discord: разберём твою ситуацию на проекте и что из архива смотреть в первую очередь.</p>
      <ul class="vip-bullets">
        <li>Разбор твоей ситуации на проекте</li>
        <li>Подскажу, какие клипы из архива смотреть под твою цель</li>
        <li>Ответы на вопросы по 5РП</li>
        <li>Голосовой разбор в Discord</li>
      </ul>
      <a href="#" class="dc-btn" onclick="return openDiscordDM(event)">
        <svg viewBox="0 0 24 24"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.001.022.015.04.034.051a19.9 19.9 0 0 0 5.993 3.03.077.077 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.11 13.11 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/></svg>
        Записаться на консультацию — Discord
      </a>
      <div class="dc-hint">Discord: <b>zxkssen</b> · по клику скопируется готовый текст — вставь его в личку и допиши свои данные</div>
    </div>
  </div>`
};

// заглушки для закрытых тарифом блоков (чтобы вёрстка не прыгала; сам контент не уходит)
const STUBS = {
  sp1: '<div class="scheme-panel" id="sp1"><div style="min-height:300px"></div></div>',
  sp2: '<div class="scheme-panel" id="sp2"><div style="min-height:300px"></div></div>',
  bankroll: '<div class="wrap fadein" id="bankroll"><div style="min-height:260px"></div></div>',
};

// схемы ставок: тактики 1, 2, 3 (индекс = номер тактики − 1)
const SCHEME_BASE = [
  // Тактика 1 · 8 фишек
  [
    {type:'straight',nums:[0],color:'red',label:'1'},
    {type:'corner',nums:[2,3,5,6],color:'red',label:'1'},
    {type:'corner',nums:[7,8,10,11],color:'red',label:'1'},
    {type:'dozen',d:1,color:'red',label:'2'},
    {type:'outside',key:'1-18',color:'red',label:'1'},
    {type:'outside',key:'even',color:'red',label:'1'},
    {type:'column',col:1,color:'red',label:'1'}
  ],
  // Тактика 2 · 15 фишек (добавлены сплиты 1-4 и 9-12, на 1st 12 стоит 3 фишки)
  [
    {type:'straight',nums:[0],color:'red',label:'2'},
    {type:'split',nums:[1,4],color:'red',label:'1'},
    {type:'corner',nums:[2,3,5,6],color:'red',label:'1'},
    {type:'split',nums:[9,12],color:'red',label:'1'},
    {type:'corner',nums:[7,8,10,11],color:'red',label:'1'},
    {type:'dozen',d:1,color:'red',label:'3'},
    {type:'outside',key:'1-18',color:'red',label:'2'},
    {type:'outside',key:'even',color:'red',label:'2'},
    {type:'column',col:1,color:'red',label:'2'}
  ],
  // Тактика 3 · 24 фишки (по 2 фишки на каре/сплитах и по центру 0)
  [
    {type:'straight',nums:[0],color:'red',label:'3'},
    {type:'split',nums:[1,4],color:'red',label:'2'},
    {type:'corner',nums:[2,3,5,6],color:'red',label:'2'},
    {type:'split',nums:[9,12],color:'red',label:'2'},
    {type:'corner',nums:[7,8,10,11],color:'red',label:'2'},
    {type:'dozen',d:1,color:'red',label:'4'},
    {type:'outside',key:'1-18',color:'red',label:'3'},
    {type:'outside',key:'even',color:'red',label:'3'},
    {type:'column',col:1,color:'red',label:'3'}
  ]
];

// секторы: [тактика][сектор]. Сектор 1 — как была (1st 12). Сектор 2 и 3 — тот же рисунок, сдвинутый на 12 и 24 числа:
// ноль на месте, дюжина → 2nd/3rd 12, для сектора 3 вместо 1-18/Even стоят 19-36/Odd, колонка та же
function sector(chips, s) {
  if (s === 0) return chips;
  return chips.map(ch => {
    const o = Object.assign({}, ch);
    if (o.nums && o.nums[0] !== 0) o.nums = o.nums.map(n => n + 12 * s);
    if (o.type === 'dozen') o.d = ch.d + s;
    if (o.type === 'outside' && s === 2) o.key = ch.key === '1-18' ? '19-36' : ch.key === 'even' ? 'odd' : ch.key;
    return o;
  });
}
const SCHEME = SCHEME_BASE.map(t => [0, 1, 2].map(s => sector(t, s)));

// клипы 5РП. Доступ по тарифу считает сервер (api/_access.js), ссылка уходит только открытым
const CLIPS = [
  {title:'ПРИМЕР: название клипа',cat:'money',added:'2026-12-01',vip:false,url:'',desc:'Одна-две строки о том, что в клипе. Замени этот пример своим клипом.'},
  {title:'ПРИМЕР: свежий клип',cat:'tips',added:'2026-12-12',vip:false,url:'',desc:'Новый клип: «Базовый» его не увидит, если купил раньше даты выхода.'},
  {title:'ПРИМЕР: VIP-клип',cat:'situations',added:'2026-12-10',vip:true,url:'',desc:'Клип только для VIP — остальным показывается с замком.'}
];



// ── трекер сессии: баланс → тактика/фишка (как в блоке «Масштабирование»), правила и тексты подсказок
const TRACKER_BAL = [
  { from: 100000,  tac: 1, mult: 1, chip: 5000 },
  { from: 300000,  tac: 2, mult: 1, chip: 5000 },
  { from: 500000,  tac: 3, mult: 1, chip: 5000 },
  { from: 1000000, tac: 2, mult: 1, chip: 25000 },
  { from: 3000000, tac: 2, mult: 1, chip: 50000 },
  { from: 7000000, tac: 3, mult: 2, chip: 100000 },
];
const TRACKER_RULES = { coldN: 4, coldCap: 4, weirdN: 4, loseN: 3, stopLoss: 30, takeProfit: 40 };
const TRACKER_MSG = {
  stop: 'Стоп-лосс: слито {pct}% банка. Выходишь, сессия закончена.',
  take: '+{pct}% к банку — фиксируй и выходи.',
  weird: 'Странная серия: {d} выпадает подряд (счётчик: {n}). Не лезь в серию и не добавляй фишки: пауза 2–3 прокрута или перезаход в мотель, потом снова с базы. Ноль из базы не снимай.',
  lose: 'Проигрышей подряд по базе: {n}. По правилу «Смена стола» смени стол (перезаход): новый вход — новый цикл.',
  addon: 'Добавка на {d}: осталось {left} из {cap} прокрутов. Зашло — возвращаешься к базе.',
  cold: '{d} не выпадал {n} подряд — холодная зона. Добавь +1 фишку сверх базы на этот сектор, максимум на {cap} прокрута.',
  coldMany: '{d} молчат по {n} подряд. Добавка одна за раз — выбери один сектор.',
  banned: 'Не догоняем до конца сессии: {d}.',
  ok: 'Играй базу. Холодных секторов нет.',
};
function trackerFor(tier) {
  return { bal: tier === 'base' ? TRACKER_BAL.slice(0, 1) : TRACKER_BAL, rules: TRACKER_RULES, msg: TRACKER_MSG };
}

function fill(skel, slots, pick) {
  return skel.replace(/<!--@([\w-]+)-->/g, (_, id) => pick(id, slots[id] || '', STUBS[id] || ''));
}

// tier: base | full | vip
module.exports.robrun = function (tier) {
  const html = fill(ROBRUN_SKELETON, ROBRUN_SLOTS, (id, real, stub) => {
    if (id === 'vip-review') return tier === 'vip' ? real : '';
    return tier === 'base' ? stub : real; // тактики 2–3 и банкролл — с «Полного»
  });
  const scheme = tier === 'base' ? [SCHEME[0], [], []] : SCHEME;
  return { html, scheme, tracker: trackerFor(tier) };
};

module.exports.rp5 = function (tier, actMs, stateOf) {
  const html = fill(RP5_SKELETON, RP5_SLOTS, (id, real) => (id === 'vip-review-5rp' && tier === 'vip' ? real : ''));
  const clips = CLIPS.map(c => {
    const st = stateOf(c, tier, actMs);
    const o = { title: c.title, cat: c.cat, added: c.added, vip: !!c.vip, desc: c.desc || '', state: st };
    if (st === 'open') o.url = c.url || '';
    return o;
  });
  return { html, clips };
};
