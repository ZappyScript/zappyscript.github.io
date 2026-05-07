// ============================================================
// CONTEXT PROFILES — Defines assumptions for each content type
// ============================================================

const CONTEXTS = {
  // PvE Contexts
  'pve-solo': {
    label: 'Solo / Overland', type: 'pve', role: 'dps',
    group_pen: 0, has_tank: false, boss_resist: 18200,
    pen_weight: 1.5, sustain_weight: 1.3, survivability_weight: 1.2,
    assume_potions: false, kinras_penalty: 0.3,
    notes: ['No group penetration — self-pen is critical', 'Survivability matters', 'Sustain matters (no healer)', 'Simple rotations preferred']
  },
  'pve-normal-dungeon': {
    label: 'Normal Dungeon', type: 'pve', role: 'dps',
    group_pen: 3000, has_tank: true, boss_resist: 18200,
    pen_weight: 1.2, sustain_weight: 1.0, survivability_weight: 0.8,
    assume_potions: false, kinras_penalty: 0.2,
    notes: ['Tank may apply Crusher (+1622) and taunt', 'Bosses die fast — AoE and burst matter', 'Kinras stacks may drop between pulls']
  },
  'pve-vet-dungeon': {
    label: 'Veteran Dungeon / Pug', type: 'pve', role: 'dps',
    group_pen: 5000, has_tank: true, boss_resist: 18200,
    pen_weight: 1.1, sustain_weight: 1.0, survivability_weight: 1.0,
    assume_potions: false, kinras_penalty: 0.15,
    notes: ['Major Breach likely from tank', 'Minor Breach/Alkosh unreliable', 'Mechanics may disrupt uptime', 'Self-pen still valuable']
  },
  'pve-normal-trial': {
    label: 'Normal Trial Entry', type: 'pve', role: 'dps',
    group_pen: 8000, has_tank: true, boss_resist: 18200,
    pen_weight: 0.8, sustain_weight: 0.8, survivability_weight: 0.7,
    assume_potions: true, kinras_penalty: 0.1,
    notes: ['Major Breach from tank likely', 'Some group pen support', 'Learning positioning and rotation', 'Potions expected']
  },
  'pve-vet-trial': {
    label: 'Veteran Trial Entry', type: 'pve', role: 'dps',
    group_pen: 10000, has_tank: true, boss_resist: 18200,
    pen_weight: 0.6, sustain_weight: 0.7, survivability_weight: 0.6,
    assume_potions: true, kinras_penalty: 0.05,
    notes: ['Good group debuffs expected', 'Mechanics disrupt uptime', 'Rotation consistency matters']
  },
  'pve-organized-trial': {
    label: 'Organized Trial', type: 'pve', role: 'dps',
    group_pen: 12000, has_tank: true, boss_resist: 18200,
    pen_weight: 0.3, sustain_weight: 0.5, survivability_weight: 0.3,
    assume_potions: true, kinras_penalty: 0,
    notes: ['Major+Minor Breach + Crusher + Alkosh', 'Near pen cap from group', 'High uptime expected', 'Potions for Major Brutality']
  },
  'pve-parse': {
    label: 'Parse Dummy', type: 'pve', role: 'dps',
    group_pen: 18200, has_tank: false, boss_resist: 18200,
    pen_weight: 0, sustain_weight: 0.3, survivability_weight: 0,
    assume_potions: true, kinras_penalty: 0,
    notes: ['21M dummy provides all debuffs', 'Stationary target', 'Perfect conditions', 'Theoretical maximum DPS']
  },
  // PvE Tank
  'pve-tank': {
    label: 'PvE Tank', type: 'pve', role: 'tank',
    group_pen: 0, has_tank: true, boss_resist: 18200,
    pen_weight: 0, sustain_weight: 1.5, survivability_weight: 2.0,
    assume_potions: true, kinras_penalty: 1.0,
    notes: ['YOU are the tank', 'Survivability and group support are everything', 'Apply debuffs (Crusher, Major Breach)', 'Resource management critical']
  },
  // PvE Healer
  'pve-healer': {
    label: 'PvE Healer', type: 'pve', role: 'healer',
    group_pen: 0, has_tank: true, boss_resist: 18200,
    pen_weight: 0, sustain_weight: 1.5, survivability_weight: 1.0,
    assume_potions: true, kinras_penalty: 1.0,
    notes: ['Healing output and sustain are primary', 'Group buffs matter', 'Some DPS expected in trials', 'Resource management critical']
  },
  // PvP Contexts
  'pvp-bg-gank': {
    label: 'BG Gank', type: 'pvp', role: 'dps',
    battle_spirit: true, avg_target_resist: 25000, avg_target_hp: 35000,
    burst_weight: 1.5, mobility_weight: 1.3, reset_weight: 1.2, sustain_weight: 0.7,
    pen_weight: 1.0,
    notes: ['Battle Spirit: 50% damage reduction', 'Fast fights, repeated engages', 'Mobility is damage', 'Target selection > raw burst']
  },
  'pvp-bg-brawl': {
    label: 'BG Brawler', type: 'pvp', role: 'dps',
    battle_spirit: true, avg_target_resist: 25000, avg_target_hp: 35000,
    burst_weight: 0.8, mobility_weight: 1.0, reset_weight: 0.8, sustain_weight: 1.3,
    pen_weight: 0.8,
    notes: ['Sustained damage + survivability', 'Self-healing critical', 'Cannot rely on one-shot burst', 'Resource management matters']
  },
  'pvp-cyro-gank': {
    label: 'Cyrodiil Gank', type: 'pvp', role: 'dps',
    battle_spirit: true, avg_target_resist: 25000, avg_target_hp: 35000,
    burst_weight: 1.5, mobility_weight: 1.0, reset_weight: 1.0, sustain_weight: 0.5,
    pen_weight: 1.0,
    notes: ['More prep time than BG', 'Potion window viable', 'Stealth approach', 'Pick targets carefully']
  },
  'pvp-cyro-small': {
    label: 'Cyrodiil Smallscale', type: 'pvp', role: 'dps',
    battle_spirit: true, avg_target_resist: 28000, avg_target_hp: 37000,
    burst_weight: 0.8, mobility_weight: 1.0, reset_weight: 1.0, sustain_weight: 1.2,
    pen_weight: 0.8,
    notes: ['Burst + survive + group synergy', 'Cannot be pure glass cannon', 'Extended fights likely']
  },
  'pvp-duel': {
    label: 'Duel', type: 'pvp', role: 'dps',
    battle_spirit: true, avg_target_resist: 30000, avg_target_hp: 38000,
    burst_weight: 0.7, mobility_weight: 0.5, reset_weight: 0.3, sustain_weight: 1.5,
    pen_weight: 0.7,
    notes: ['Sustained pressure wins duels', 'Resource management is key', 'Defensive layering critical', 'Cannot vanish and reset']
  },
};

const SKILL_LEVELS = {
  beginner:     { weave_ratio: 0.5,  uptime_mult: 0.7,  kinras_viable: false, label: 'Beginner' },
  intermediate: { weave_ratio: 0.75, uptime_mult: 0.85, kinras_viable: true,  label: 'Intermediate' },
  advanced:     { weave_ratio: 0.9,  uptime_mult: 0.95, kinras_viable: true,  label: 'Advanced' },
  expert:       { weave_ratio: 0.98, uptime_mult: 1.0,  kinras_viable: true,  label: 'Expert' },
};

// Map context keys to weapon config keys
function getWeaponConfigKey(ctxKey, role) {
  if (role === 'tank') return 'pve-tank';
  if (role === 'healer') return 'pve-healer';
  const map = {
    'pve-solo': 'pve-stam-dps', 'pve-normal-dungeon': 'pve-stam-dps',
    'pve-vet-dungeon': 'pve-stam-dps', 'pve-normal-trial': 'pve-stam-dps',
    'pve-vet-trial': 'pve-stam-dps', 'pve-organized-trial': 'pve-stam-dps',
    'pve-parse': 'pve-stam-dps', 'pve-tank': 'pve-tank', 'pve-healer': 'pve-healer',
    'pvp-bg-gank': 'pvp-gank', 'pvp-bg-brawl': 'pvp-brawl',
    'pvp-cyro-gank': 'pvp-gank', 'pvp-cyro-small': 'pvp-brawl', 'pvp-duel': 'pvp-brawl',
  };
  return map[ctxKey] || 'pve-stam-dps';
}

function getWeaponsForBuild(className, ctxKey, role) {
  // Try class-specific config first
  const configs = DATA.weapon_configs?.configs;
  if (configs && configs[className]) {
    const classConfigs = configs[className];
    let key = getWeaponConfigKey(ctxKey, role);
    if (!classConfigs[key]) {
      if (key === 'pvp-gank') key = 'pvp-burst';
      if (!classConfigs[key]) key = 'pvp-brawl';
      if (!classConfigs[key]) key = 'pve-stam-dps';
    }
    if (classConfigs[key]) return classConfigs[key];
  }
  return { front: 'Dual Wield (Daggers)', back: 'Bow', notes: 'Default' };
}

// Score ALL weapon combos for a given context and return ranked list
function scoreAllWeapons(className, ctxKey, role) {
  const ctx = CONTEXTS[ctxKey] || {};
  const isPvP = ctx.type === 'pvp';
  const isGank = ctxKey.includes('gank');
  const isTank = role === 'tank';
  const isHealer = role === 'healer';
  const wp = DATA.weapon_passives?.weapon_types;
  if (!wp) return [];

  const frontOptions = [
    { type: 'Dual Wield', sub: 'Daggers', label: 'DW Daggers' },
    { type: 'Dual Wield', sub: 'Swords', label: 'DW Swords' },
    { type: 'Dual Wield', sub: 'Axes', label: 'DW Axes' },
    { type: 'Dual Wield', sub: 'Maces', label: 'DW Maces' },
    { type: 'Two-Handed', sub: 'Greatsword', label: '2H Greatsword' },
    { type: 'Two-Handed', sub: 'Battle Axe', label: '2H Battle Axe' },
    { type: 'Two-Handed', sub: 'Maul', label: '2H Maul' },
    { type: 'Destruction Staff', sub: 'Inferno Staff', label: 'Inferno Staff' },
    { type: 'Destruction Staff', sub: 'Lightning Staff', label: 'Lightning Staff' },
    { type: 'One Hand and Shield', sub: null, label: '1H + Shield' },
    { type: 'Restoration Staff', sub: null, label: 'Restoration Staff' },
  ];
  const backOptions = [
    { type: 'Bow', sub: null, label: 'Bow' },
    { type: 'Two-Handed', sub: 'Greatsword', label: '2H Greatsword' },
    { type: 'Two-Handed', sub: 'Maul', label: '2H Maul' },
    { type: 'Destruction Staff', sub: 'Inferno Staff', label: 'Inferno Staff' },
    { type: 'Destruction Staff', sub: 'Ice Staff', label: 'Ice Staff' },
    { type: 'Destruction Staff', sub: 'Lightning Staff', label: 'Lightning Staff' },
    { type: 'One Hand and Shield', sub: null, label: '1H + Shield' },
    { type: 'Restoration Staff', sub: null, label: 'Restoration Staff' },
  ];

  function scoreWeapon(opt, bar) {
    let s = 0;
    const wt = wp[opt.type];
    if (!wt) return 0;

    // Base weapon damage
    s += (wt.base_weapon_damage || 0) * 0.01;

    // Subtype bonuses
    if (opt.sub && wt.subtypes?.[opt.sub]) {
      const st = wt.subtypes[opt.sub];
      if (st.stat === 'crit_damage') s += st.value_per * 800 * (isPvP ? 0.7 : 1.0); // crit dmg less valuable in PvP
      if (st.stat === 'weapon_damage') s += st.value_per * 3;
      if (st.stat === 'penetration') s += st.value_per * (ctx.pen_weight || 0.5) * 2;
      if (st.stat === 'dot_damage') s += st.value_per * 400;
      if (st.stat === 'direct_damage') s += st.value_per * 400;
    }

    // Role-specific scoring
    if (isTank) {
      if (opt.type === 'One Hand and Shield') s += 500;
      if (opt.sub === 'Ice Staff') s += 400;
      if (opt.type === 'Dual Wield' || opt.type === 'Bow') s -= 200;
    }
    if (isHealer) {
      if (opt.type === 'Restoration Staff') s += 500;
      if (opt.type.includes('Destruction')) s += (bar === 'back' ? 200 : 100);
      if (opt.type === 'Dual Wield') s -= 100;
    }

    // PvP gank: mobility matters
    if (isGank) {
      if (opt.type === 'Bow' && bar === 'back') s += 100; // Hasty Retreat
      if (opt.sub === 'Greatsword' && bar === 'back') s += 80; // Rally + Battle Rush
    }

    // PvP brawl: maces for pen, S&B for defense
    if (isPvP && !isGank) {
      if (opt.sub === 'Maces') s += 200;
      if (opt.type === 'One Hand and Shield' && bar === 'back') s += 150;
      if (opt.sub === 'Ice Staff' && bar === 'back') s += 120; // Chilled procs
    }

    // DPS front bar prefers high weapon damage
    if (!isTank && !isHealer && bar === 'front') {
      if (opt.type === 'Dual Wield') s += 80; // highest base wep dmg
    }

    // Back bar DoT value
    if (bar === 'back' && !isTank && !isHealer) {
      if (opt.type === 'Bow') s += 100; // Endless Hail + Poison Injection
      if (opt.type === 'Two-Handed') s += 90; // Stampede + Carve
      if (opt.sub === 'Inferno Staff') s += 70; // Wall of Elements
    }

    return s;
  }

  const combos = [];
  for (const front of frontOptions) {
    for (const back of backOptions) {
      // Skip same type on both bars (unless destro staves which is valid)
      if (front.type === back.type && front.type !== 'Destruction Staff') continue;
      const fs = scoreWeapon(front, 'front');
      const bs = scoreWeapon(back, 'back');
      combos.push({
        front: front.label, back: back.label,
        front_type: front.type, back_type: back.type,
        front_sub: front.sub, back_sub: back.sub,
        score: fs + bs,
        front_score: fs, back_score: bs,
      });
    }
  }
  combos.sort((a, b) => b.score - a.score);
  return combos;
}
