import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const origin = req.nextUrl.origin || 'http://localhost:3000';
  const html = `<!doctype html>
<html lang="pl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="theme-color" content="#E6F4EC" />
  <title>Bezpieczne gojenie — Opieka Milenki · BM Clinic</title>
  <style>
    * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Plus Jakarta Sans", sans-serif;
      background:
        radial-gradient(circle at 15% 16%, rgba(198, 246, 213, 0.78) 0%, transparent 48%),
        radial-gradient(circle at 85% 22%, rgba(212, 223, 250, 0.9) 0%, transparent 52%),
        linear-gradient(180deg, #EDF4F2 0%, #E5E2F5 54%, #DDD8EE 100%);
      color: #231C3D;
      min-height: 100dvh;
      padding: max(env(safe-area-inset-top), 16px) 14px max(env(safe-area-inset-bottom), 32px);
    }
    .shell { max-width: 440px; margin: 0 auto; display: flex; flex-direction: column; gap: 14px; }
    .glass-panel {
      background: linear-gradient(180deg, rgba(255,255,255,0.88) 0%, rgba(238,233,250,0.74) 100%);
      border: 1.5px solid rgba(255,255,255,0.95);
      border-radius: 26px;
      padding: 18px;
      box-shadow: inset 0 2px 3px rgba(255,255,255,0.95), 0 14px 30px rgba(64,46,115,0.1);
      backdrop-filter: blur(18px);
    }
    h1 { font-family: Georgia, serif; font-weight: 500; font-size: 24px; line-height: 1.22; margin: 6px 0; color: #20183B; }
    p { font-size: 13.5px; line-height: 1.5; margin: 0; color: #4A4368; }
    .pills { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; margin-top: 10px; }
    .pill {
      min-height: 48px; padding: 8px 12px; border-radius: 18px; font-size: 13px; font-weight: 700; cursor: pointer;
      border: 1.5px solid rgba(255,255,255,0.95);
      background: rgba(255,255,255,0.86); color: #2E254D;
      display: flex; align-items: center; gap: 8px;
    }
    .pill span.ico { font-size: 26px; line-height: 1; }
    .pill.active {
      background: linear-gradient(180deg, #D9F9E6 0%, #9AE6B4 100%);
      color: #123E29; border-color: #68D391;
    }
    .mascots { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; margin-top: 10px; }
    .m-btn {
      min-height: 62px; border-radius: 16px; cursor: pointer; font-size: 11px; font-weight: 700; color: #261E45;
      border: 1.5px solid #fff; background: rgba(255,255,255,0.86);
      display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px;
    }
    .m-btn span { font-size: 28px; line-height: 1; }
    .m-btn.active { background: #DFF7E8; border-color: #2E9467; }
    .scale-row { display: grid; grid-template-columns: repeat(6, 1fr); gap: 5px; margin-top: 8px; }
    .s-btn {
      min-height: 58px; border-radius: 15px; border: 1.5px solid #fff;
      background: rgba(255,255,255,0.88); font-size: 24px; cursor: pointer;
      display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px;
    }
    .s-btn span { font-size: 10px; font-weight: 700; color: #3D355B; }
    .s-btn.active.good { background: #C6F6D5; border-color: #2E9467; transform: scale(1.04); }
    .s-btn.active.warn { background: #FCE8F2; border-color: #A62B69; transform: scale(1.04); }
    .cta-jewel {
      width: 100%; min-height: 54px; border-radius: 999px; cursor: pointer; margin-top: 12px;
      font-size: 16px; font-weight: 700; color: #FFF;
      border: 1.5px solid rgba(244,225,255,0.75);
      background: linear-gradient(180deg, #9166C5 0%, #582B93 52%, #3D186E 100%);
    }
    input, textarea {
      width: 100%; font-size: 15px; padding: 11px 14px; border-radius: 16px;
      border: 1.5px solid #fff; background: rgba(255,255,255,0.86);
      color: #231C3D; margin-top: 8px; font-family: inherit;
    }
    .msg {
      padding: 14px; border-radius: 18px; background: #DFF7E8;
      border: 1.5px solid #68D391; color: #154931; font-size: 14px; font-weight: 600; display: none;
    }
  </style>
</head>
<body>
  <div class="shell">
    <div class="glass-panel">
      <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;color:#1D6B48;">
        <span>BM CLINIC</span><span>😊 Bezpieczne gojenie · 9 Dni</span>
      </div>
      <h1>Cześć, tu Milenka i Pani Jadwiga 🩹</h1>
      <p id="tipBox">Wybierz swój dział i wysyłaj 2 krótkie wiadomości dziennie (rano i po południu).</p>
      <div class="pills" id="specs">
        <button type="button" class="pill active" data-s="proktologia"><span class="ico">🍑</span>Proktologia</button>
        <button type="button" class="pill" data-s="flebologia"><span class="ico">🦩</span>Flebologia</button>
        <button type="button" class="pill" data-s="chirurgia"><span class="ico">🐹</span>Chirurgia</button>
        <button type="button" class="pill" data-s="medycyna-estetyczna"><span class="ico">💐</span>Estetyka</button>
      </div>
    </div>
    <div class="glass-panel">
      <strong style="font-size:13px;">Towarzysz spokojnego procesu gojenia:</strong>
      <div class="mascots">
        <button type="button" class="m-btn active" data-m="peach"><span>🍑</span>Dział</button>
        <button type="button" class="m-btn" data-m="bear"><span>🧸</span>Miś</button>
        <button type="button" class="m-btn" data-m="hamster"><span>🐹</span>Chomik</button>
        <button type="button" class="m-btn" data-m="emoji"><span>😊</span>Buźka</button>
        <button type="button" class="m-btn" data-m="jadzia"><span>👩‍⚕️</span>Jadzia</button>
      </div>
    </div>
    <div class="glass-panel">
      <strong style="font-size:14px;">Kontakt z Milenką (☀️ Rano / 🌙 Popołudnie)</strong>
      <input id="name" placeholder="Twoje imię (np. Pani Kasia) *" />
      <div style="margin-top:10px;font-size:13px;"><strong>Lewy wąs (10:10): Jak bardzo Cię boli?</strong></div>
      <div class="scale-row" data-field="pain"></div>
      <div style="margin-top:10px;font-size:13px;"><strong>Prawy wąs: Czy występują objawy, które powodują u Ciebie niepokój w kontekście procesu gojenia?</strong></div>
      <div class="scale-row" data-field="worry"></div>
      <div style="margin-top:12px">
        <label style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600;cursor:pointer;">
          <input type="checkbox" id="extraMeds" style="width:20px;height:20px;margin:0;" />
          Dodatkowa tabletka przeciwbólowa ponad plan podstawowy
        </label>
      </div>
      <textarea id="note" rows="2" placeholder="Krótka wiadomość własnymi słowami (opcjonalnie)…"></textarea>
      <button type="button" class="cta-jewel" id="sendBtn">Wyślij wiadomość do Milenki</button>
    </div>
    <div class="msg" id="msgBox"></div>
  </div>
  <script>
    const faces = ['😌','🙂','😐','😕','😣','😢'];
    const tips = {
      'proktologia': '🪑 Wskazówka: przy siadaniu używaj poduszki całkowicie odciążającej okolicę odbytu.',
      'flebologia': '🦵 Wskazówka: pilnuj, by pończocha uciskowa nie obcierała okolicy podkolanowej!',
      'chirurgia': '👩‍⚕️ Pani Jadzia: suchy, kolorowy plasterek w gwiazdki chroni szwy i poprawia humor!',
      'medycyna-estetyczna': '☀️ Codziennie: krem nawilżający + w słońcu mineralny filtr SPF 50+!'
    };
    const state = { specialty: 'proktologia', mascot: 'peach', pain: 1, worry: 1 };
    document.querySelectorAll('#specs .pill').forEach(b => b.onclick = () => {
      document.querySelectorAll('#specs .pill').forEach(x => x.classList.remove('active'));
      b.classList.add('active'); state.specialty = b.dataset.s;
      document.getElementById('tipBox').textContent = tips[state.specialty];
    });
    document.querySelectorAll('.m-btn').forEach(b => b.onclick = () => {
      document.querySelectorAll('.m-btn').forEach(x => x.classList.remove('active'));
      b.classList.add('active'); state.mascot = b.dataset.m;
    });
    document.querySelectorAll('.scale-row').forEach(row => {
      const f = row.dataset.field;
      faces.forEach((emo, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 's-btn' + (idx === 1 ? ' active good' : '');
        btn.innerHTML = emo + '<span>' + (6 - idx) + ' pkt</span>';
        btn.onclick = () => {
          row.querySelectorAll('.s-btn').forEach(x => x.className = 's-btn');
          btn.className = 's-btn active ' + (idx >= 3 ? 'warn' : 'good');
          state[f] = idx;
        };
        row.appendChild(btn);
      });
    });
    document.getElementById('sendBtn').onclick = async () => {
      const slot = new Date().getHours() < 14 ? 'morning' : 'afternoon';
      const payload = {
        displayName: document.getElementById('name').value || 'Pacjent (Aplikacja Mobilna)',
        specialty: state.specialty,
        slot, mascot: state.mascot,
        painLevel: state.pain, worryLevel: state.worry, discomfortLevel: state.worry,
        extraPainMeds: document.getElementById('extraMeds').checked,
        patientNote: document.getElementById('note').value
      };
      const box = document.getElementById('msgBox');
      box.style.display = 'block';
      try {
        const res = await fetch('${origin}/api/healing-care', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
        const data = await res.json();
        box.textContent = data.reassuranceMessage || 'Wiadomość wysłana do Milenki — jesteśmy obok Ciebie 🌿';
      } catch {
        localStorage.setItem('bm_offline_checkin_' + Date.now(), JSON.stringify(payload));
        box.textContent = 'Zapisaliśmy Twoją wiadomość w telefonie 🌿 Kontakt: +48 510 432 361.';
      }
    };
  </script>
</body>
</html>`;

  return new NextResponse(html, {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Disposition': 'attachment; filename="Spokojne-Gojenie-BM-Clinic.html"',
    },
  });
}
