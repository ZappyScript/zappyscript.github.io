// ============================================================
// PENETRATION CALCULATOR
// ============================================================

function renderPenCalculator(buildData) {
  const ctx = buildData?.ctx;
  const isPvP = ctx?.type === 'pvp';
  const divisor = isPvP ? 66000 : 50000;
  const targetResist = isPvP ? (ctx.avg_target_resist || 25000) : (ctx?.boss_resist || 18200);
  const groupPen = isPvP ? 0 : (ctx?.group_pen || 0);

  return `
  <div class="card">
    <div class="card-title">Penetration Calculator</div>
    <div class="card-subtitle">Input your pen sources to find your gap</div>

    <div class="grid-2" style="gap:16px;margin-top:12px;">
      <div>
        <div class="section-title">Your Penetration Sources</div>
        <div class="pen-row"><label>Sharpened Weapon(s)</label>
          <select id="pen-sharp" onchange="updatePen()">
            <option value="0">None</option>
            <option value="1638">1× Sharpened 1H (1,638)</option>
            <option value="3276" selected>2× Sharpened 1H (3,276)</option>
            <option value="3276">1× Sharpened 2H (3,276)</option>
          </select>
        </div>
        <div class="pen-row"><label>Mundus Stone</label>
          <select id="pen-mundus" onchange="updatePen()">
            <option value="0">Not The Lover</option>
            <option value="2744">The Lover (base: 2,744)</option>
            <option value="3996">The Lover (5 Divines: 3,996)</option>
            <option value="4492" ${isPvP || (ctx?.pen_weight||0) > 1 ? 'selected' : ''}>The Lover (7 Divines: 4,492)</option>
          </select>
        </div>
        <div class="pen-row"><label>Set Bonuses (total)</label>
          <input type="number" id="pen-sets" value="${isPvP ? '2974' : '1487'}" onchange="updatePen()" style="width:100px;">
        </div>
        <div class="pen-row"><label>CP: Piercing (350/stage × 2)</label>
          <select id="pen-cp-piercing" onchange="updatePen()">
            <option value="0">0 stages</option>
            <option value="350">1 stage (350)</option>
            <option value="700" selected>2 stages (700)</option>
          </select>
        </div>
        <div class="pen-row"><label>CP: Force of Nature</label>
          <select id="pen-cp-fon" onchange="updatePen()">
            <option value="0" selected>Not slotted</option>
            <option value="660">1 status effect (660)</option>
            <option value="1320">2 status effects (1,320)</option>
            <option value="1980">3 status effects (1,980)</option>
          </select>
        </div>
        ${isPvP ? '' : `
        <div class="section-title" style="margin-top:12px;">Group Debuffs on Target</div>
        <div class="pen-row"><label><input type="checkbox" id="pen-major-breach" onchange="updatePen()" ${groupPen >= 5948 ? 'checked' : ''}> Major Breach (5,948)</label></div>
        <div class="pen-row"><label><input type="checkbox" id="pen-minor-breach" onchange="updatePen()" ${groupPen >= 8922 ? 'checked' : ''}> Minor Breach (2,974)</label></div>
        <div class="pen-row"><label><input type="checkbox" id="pen-crusher" onchange="updatePen()"> Crusher Enchant (~1,622)</label></div>
        <div class="pen-row"><label><input type="checkbox" id="pen-alkosh" onchange="updatePen()"> Alkosh (~3,010)</label></div>
        `}
        ${isPvP ? `
        <div class="section-title" style="margin-top:12px;">Your Debuffs on Target</div>
        <div class="pen-row"><label><input type="checkbox" id="pen-sundered" onchange="updatePen()" checked> Sundered / Minor Breach (2,974)</label></div>
        ` : ''}
      </div>

      <div>
        <div class="section-title">Result</div>
        <div id="pen-result" style="font-size:0.9em;line-height:1.8;"></div>
      </div>
    </div>
  </div>`;
}

function updatePen() {
  const get = id => {
    const el = document.getElementById(id);
    if (!el) return 0;
    if (el.type === 'checkbox') return el.checked ? parseInt(el.value || el.dataset?.value || 0) : 0;
    return parseInt(el.value) || 0;
  };

  const ctxKey = document.getElementById('sel-context')?.value || 'pve-vet-dungeon';
  const ctx = CONTEXTS[ctxKey];
  const isPvP = ctx?.type === 'pvp';
  const divisor = isPvP ? 66000 : 50000;
  const targetResist = isPvP ? (ctx.avg_target_resist || 25000) : (ctx?.boss_resist || 18200);

  // Self pen
  const selfPen = get('pen-sharp') + get('pen-mundus') + get('pen-sets') + get('pen-cp-piercing') + get('pen-cp-fon');

  // Group/debuff pen
  let debuffPen = 0;
  if (!isPvP) {
    if (document.getElementById('pen-major-breach')?.checked) debuffPen += 5948;
    if (document.getElementById('pen-minor-breach')?.checked) debuffPen += 2974;
    if (document.getElementById('pen-crusher')?.checked) debuffPen += 1622;
    if (document.getElementById('pen-alkosh')?.checked) debuffPen += 3010;
  } else {
    if (document.getElementById('pen-sundered')?.checked) debuffPen += 2974;
  }

  const totalPen = selfPen + debuffPen;
  const effectiveResist = Math.max(0, targetResist - totalPen);
  const mitigation = effectiveResist / divisor;
  const damageThrough = 1 - mitigation;

  // Over-penetration check
  const overPen = Math.max(0, totalPen - targetResist);

  // What if you had more/less pen
  const penGap = Math.max(0, targetResist - totalPen);

  const el = document.getElementById('pen-result');
  if (!el) return;

  let resultClass = penGap === 0 ? 'good' : penGap < 3000 ? 'warn' : 'bad';

  el.innerHTML = `
    <div class="stat-row"><span class="stat-label">Target Resistance</span><span class="stat-value">${targetResist.toLocaleString()}</span></div>
    <div class="stat-row"><span class="stat-label">Your Self-Pen</span><span class="stat-value">${selfPen.toLocaleString()}</span></div>
    <div class="stat-row"><span class="stat-label">Debuffs on Target</span><span class="stat-value">${debuffPen.toLocaleString()}</span></div>
    <div class="stat-row"><span class="stat-label"><strong>Total Penetration</strong></span><span class="stat-value">${totalPen.toLocaleString()}</span></div>
    <hr style="border-color:var(--border);margin:8px 0;">
    <div class="stat-row"><span class="stat-label">Effective Resist</span><span class="stat-value ${resultClass}">${effectiveResist.toLocaleString()}</span></div>
    <div class="stat-row"><span class="stat-label">Target Mitigation</span><span class="stat-value ${resultClass}">${(mitigation * 100).toFixed(1)}%</span></div>
    <div class="stat-row"><span class="stat-label">Your Damage Gets Through</span><span class="stat-value ${resultClass}">${(damageThrough * 100).toFixed(1)}%</span></div>
    ${overPen > 0 ? `<div class="warning" style="margin-top:8px;">Over-penetrating by ${overPen.toLocaleString()}. Consider swapping Sharpened → Precise or Lover → Thief for more DPS.</div>` : ''}
    ${penGap > 3000 ? `<div class="warning" style="margin-top:8px;">Under-penetrating by ${penGap.toLocaleString()}. Consider adding Sharpened weapon, The Lover mundus, or a penetration set.</div>` : ''}
    ${penGap > 0 && penGap <= 3000 ? `<div class="info" style="margin-top:8px;">Slightly under-penetrating by ${penGap.toLocaleString()}. Acceptable — group debuffs or CP can cover the gap.</div>` : ''}
    ${penGap === 0 && overPen === 0 ? `<div class="info" style="margin-top:8px;">Perfect penetration — you are exactly at the target's resistance.</div>` : ''}
    <div class="pct-bar" style="margin-top:8px;">
      <div class="fill ${overPen > 0 ? 'gold' : penGap > 3000 ? 'red' : 'green'}" style="width:${Math.min(100, damageThrough * 100)}%"></div>
    </div>
  `;
}
