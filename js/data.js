// ============================================================
// DATA STORE — Loads all JSON data files in parallel
// ============================================================
const DATA = {};
const UESP_BASE = 'https://en.uesp.net/wiki/';

async function loadData() {
  const files = [
    'sets', 'skills', 'classes_and_races', 'attributes_and_formulas',
    'traits', 'mundus_stones', 'glyphs', 'gear_system', 'scribing',
    'champion_points', 'consumables', 'status_effects', 'weapon_configs',
    'weapon_passives', 'meme_builds'
  ];

  const promises = files.map(async f => {
    try {
      const resp = await fetch(`../data/${f}.json`);
      if (resp.ok) DATA[f] = await resp.json();
      else console.warn(`${f}.json not found (${resp.status})`);
    } catch (e) {
      console.warn(`Failed to load ${f}:`, e);
    }
  });

  await Promise.all(promises);
  console.log('Data loaded:', Object.keys(DATA).join(', '));
  return DATA;
}

function getSetUrl(set) {
  const wt = set.wiki_title || `Online:${set.name}`;
  return UESP_BASE + encodeURIComponent(wt.replace(/ /g, '_'));
}

function getSkillUrl(skill) {
  const wt = skill.wiki_title || `Online:${skill.name}`;
  return UESP_BASE + encodeURIComponent(wt.replace(/ /g, '_'));
}
