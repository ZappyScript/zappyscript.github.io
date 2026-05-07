// ============================================================
// CHAMPION POINTS UI
// ============================================================

let cpAllocation = { warfare: 0, fitness: 0, craft: 0 };
let cpSlotted = { warfare: [], fitness: [], craft: [] };

function renderChampionPoints(buildCtx) {
  const cp = DATA.champion_points;
  if (!cp) return '<div class="info">Champion Points data not loaded.</div>';

  const ctx = buildCtx?.ctx;
  const role = ctx?.role || 'dps';
  const isPvP = ctx?.type === 'pvp';

  let html = `
  <div class="card">
    <div class="card-title">Champion Points</div>
    <div class="card-subtitle">Cap: ${cp.cap || 3600} total (${cp.per_tree_cap || 1200} per tree). Allocate points and slot 4 perks per tree.</div>
    <div style="margin:12px 0;">
      <label style="font-size:0.85em;color:var(--muted);">Your Total CP:</label>
      <input type="number" id="cp-total" value="1200" min="0" max="3600" style="width:100px;" onchange="recalcCP()">
    </div>
  </div>`;

  for (const [treeName, treeKey, color] of [['Warfare (Blue)', 'warfare', '#6ec6ff'], ['Fitness (Red)', 'fitness', '#e94560'], ['Craft (Green)', 'craft', '#4ecca3']]) {
    const tree = cp.trees?.[treeKey];
    if (!tree) continue;

    const perks = tree.perks || [];
    const slottable = perks.filter(p => p.type === 'slottable');
    const passive = perks.filter(p => p.type !== 'slottable');

    // Recommend perks based on context
    const recommended = getRecommendedCP(treeKey, role, isPvP);

    html += `
    <div class="card" style="border-left: 3px solid ${color};">
      <div class="card-title" style="color:${color};">${treeName}</div>

      <div style="margin-bottom:12px;">
        <strong style="font-size:0.8em;color:var(--muted);">RECOMMENDED SLOTTABLE (4 max):</strong>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:4px;">
        ${recommended.slottable.map((name, i) => {
          const perk = slottable.find(p => p.name === name);
          if (!perk) return '';
          const cost = perk.cost_per_stage * perk.stages;
          return `<div class="filter-btn active" style="border-color:${color};color:${color};">
            ${i < 4 ? '★ ' : ''}${name} (${cost}pt)
          </div>`;
        }).join('')}
        </div>
      </div>

      <details>
        <summary style="cursor:pointer;color:var(--muted);font-size:0.85em;">All ${treeName} Perks (${perks.length})</summary>
        <table style="margin-top:8px;">
          <tr><th>Name</th><th>Type</th><th>Effect</th><th>Cost</th><th>Stages</th></tr>
          ${perks.map(p => {
            const isRec = recommended.slottable.includes(p.name) || recommended.passive.includes(p.name);
            const highlight = isRec ? `style="color:${color};"` : '';
            const total = p.cost_per_stage * p.stages;
            return `<tr ${highlight}>
              <td><strong>${isRec ? '★ ' : ''}${p.name}</strong></td>
              <td style="font-size:0.8em;">${p.type}</td>
              <td style="font-size:0.85em;color:var(--muted);">${p.effect?.slice(0, 120) || ''}${(p.effect?.length || 0) > 120 ? '...' : ''}</td>
              <td>${total}</td>
              <td>${p.stages}</td>
            </tr>`;
          }).join('')}
        </table>
      </details>
    </div>`;
  }

  return html;
}

function getRecommendedCP(tree, role, isPvP) {
  const recs = {
    warfare: {
      dps: {
        slottable: isPvP
          ? ['Backstabber', 'Fighting Finesse', 'Master-at-Arms', 'Deadly Aim']
          : ['Fighting Finesse', 'Master-at-Arms', 'Deadly Aim', 'Thaumaturge'],
        passive: ['Piercing', 'Precision', 'Tireless Discipline', 'Eldritch Insight', 'Mighty', 'War Mage']
      },
      tank: {
        slottable: ['Duelist\'s Rebuff', 'Enduring Resolve', 'Unassailable', 'Bulwark'],
        passive: ['Piercing', 'Preparation', 'Hardy', 'Elemental Aegis', 'Quick Recovery']
      },
      healer: {
        slottable: ['Focused Mending', 'Swift Renewal', 'Soothing Tide', 'Fighting Finesse'],
        passive: ['Blessed', 'Piercing', 'Eldritch Insight', 'Quick Recovery']
      }
    },
    fitness: {
      dps: {
        slottable: isPvP
          ? ['Celerity', 'Survival Instincts', 'Pain\'s Refuge', 'Sustained by Suffering']
          : ['Boundless Vitality', 'Rejuvenation', 'Fortified', 'Celerity'],
        passive: ['Tumbling', 'Mystic Tenacity', 'Hero\'s Vigor', 'Sprinter']
      },
      tank: {
        slottable: ['Boundless Vitality', 'Fortified', 'Rejuvenation', 'Sustained by Suffering'],
        passive: ['Tumbling', 'Mystic Tenacity', 'Hero\'s Vigor', 'Defiance']
      },
      healer: {
        slottable: ['Boundless Vitality', 'Rejuvenation', 'Fortified', 'Celerity'],
        passive: ['Tumbling', 'Mystic Tenacity', 'Hero\'s Vigor', 'Sprinter']
      }
    },
    craft: {
      dps: {
        slottable: ['Steed\'s Blessing', 'Treasure Hunter', 'Rationer', 'Liquid Efficiency'],
        passive: ['Steed\'s Blessing', 'Treasure Hunter', 'Fortune\'s Favor']
      },
      tank: {
        slottable: ['Steed\'s Blessing', 'Treasure Hunter', 'Rationer', 'Liquid Efficiency'],
        passive: ['Steed\'s Blessing', 'Treasure Hunter']
      },
      healer: {
        slottable: ['Steed\'s Blessing', 'Treasure Hunter', 'Rationer', 'Liquid Efficiency'],
        passive: ['Steed\'s Blessing', 'Treasure Hunter']
      }
    }
  };

  return recs[tree]?.[role] || recs[tree]?.dps || { slottable: [], passive: [] };
}

function recalcCP() {
  // Could recalculate stat totals based on CP allocation
  // For now just triggers a visual update
  const total = parseInt(document.getElementById('cp-total')?.value) || 0;
  console.log('CP total:', total);
}
