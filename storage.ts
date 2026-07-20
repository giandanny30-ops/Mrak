import { REST } from '@discordjs/rest';
import * as https from 'https';
import * as http from 'http';
import * as fs from 'fs';
import * as path from 'path';
import { setEmojiIds } from './emojiLoader';

const DATA_DIR = path.join(__dirname, '../../data');
const CACHE_FILE = path.join(DATA_DIR, 'app-emojis.json');

/**
 * 58 dark-aesthetic emojija za Mrak bot
 * Preuzimaju se sa Twemoji (MIT/CC-BY 4.0 licence)
 */
const EMOJI_DEFS: { name: string; codepoint: string; fallback: string }[] = [
  // ─── Moons & Stars ─────────────────────────────
  { name: 'mrak_crescent',    codepoint: '1f319',      fallback: '🌙' },
  { name: 'mrak_moon_new',    codepoint: '1f311',      fallback: '🌑' },
  { name: 'mrak_moon_full',   codepoint: '1f315',      fallback: '🌕' },
  { name: 'mrak_moon_waning', codepoint: '1f318',      fallback: '🌘' },
  { name: 'mrak_moon_waxing', codepoint: '1f314',      fallback: '🌔' },
  { name: 'mrak_stars',       codepoint: '2728',       fallback: '✨' },
  { name: 'mrak_star',        codepoint: '2b50',       fallback: '⭐' },
  { name: 'mrak_star2',       codepoint: '1f31f',      fallback: '🌟' },
  { name: 'mrak_sparkle',     codepoint: '1f4ab',      fallback: '💫' },
  { name: 'mrak_comet',       codepoint: '2604-fe0f',  fallback: '☄️' },
  { name: 'mrak_space',       codepoint: '1f30c',      fallback: '🌌' },
  { name: 'mrak_night',       codepoint: '1f303',      fallback: '🌃' },
  // ─── Flowers ────────────────────────────────────
  { name: 'mrak_sakura',      codepoint: '1f338',      fallback: '🌸' },
  { name: 'mrak_rose',        codepoint: '1f339',      fallback: '🌹' },
  { name: 'mrak_hibiscus',    codepoint: '1f33a',      fallback: '🌺' },
  { name: 'mrak_tulip',       codepoint: '1f337',      fallback: '🌷' },
  { name: 'mrak_blossom',     codepoint: '1f33c',      fallback: '🌼' },
  { name: 'mrak_bouquet',     codepoint: '1f490',      fallback: '💐' },
  { name: 'mrak_sunflower',   codepoint: '1f33b',      fallback: '🌻' },
  // ─── Nature ─────────────────────────────────────
  { name: 'mrak_leaf',        codepoint: '1f33f',      fallback: '🌿' },
  { name: 'mrak_leaves',      codepoint: '1f343',      fallback: '🍃' },
  { name: 'mrak_clover',      codepoint: '1f340',      fallback: '🍀' },
  { name: 'mrak_maple',       codepoint: '1f341',      fallback: '🍁' },
  { name: 'mrak_mushroom',    codepoint: '1f344',      fallback: '🍄' },
  { name: 'mrak_sprout',      codepoint: '1f331',      fallback: '🌱' },
  { name: 'mrak_herb',        codepoint: '1f33e',      fallback: '🌾' },
  // ─── Gems & Royalty ─────────────────────────────
  { name: 'mrak_diamond',     codepoint: '1f48e',      fallback: '💎' },
  { name: 'mrak_crystal',     codepoint: '1f52e',      fallback: '🔮' },
  { name: 'mrak_crown',       codepoint: '1f451',      fallback: '👑' },
  { name: 'mrak_gem',         codepoint: '1f4a0',      fallback: '💠' },
  { name: 'mrak_trophy',      codepoint: '1f3c6',      fallback: '🏆' },
  { name: 'mrak_ring',        codepoint: '1f48d',      fallback: '💍' },
  // ─── Hearts ─────────────────────────────────────
  { name: 'mrak_heart_purple',  codepoint: '1f49c',    fallback: '💜' },
  { name: 'mrak_heart_black',   codepoint: '1f5a4',    fallback: '🖤' },
  { name: 'mrak_heart_blue',    codepoint: '1f499',    fallback: '💙' },
  { name: 'mrak_heart_sparkle', codepoint: '1f496',    fallback: '💖' },
  { name: 'mrak_heart_broken',  codepoint: '1f494',    fallback: '💔' },
  { name: 'mrak_heart_white',   codepoint: '1f90d',    fallback: '🤍' },
  { name: 'mrak_heart_pink',    codepoint: '1fa77',    fallback: '🩷' },
  // ─── Weapons & Magic ────────────────────────────
  { name: 'mrak_sword',       codepoint: '2694-fe0f',  fallback: '⚔️' },
  { name: 'mrak_dagger',      codepoint: '1f5e1-fe0f', fallback: '🗡️' },
  { name: 'mrak_shield',      codepoint: '1f6e1-fe0f', fallback: '🛡️' },
  { name: 'mrak_hammer',      codepoint: '1f528',      fallback: '🔨' },
  { name: 'mrak_wand',        codepoint: '1fa84',      fallback: '🪄' },
  { name: 'mrak_bow',         codepoint: '1f3f9',      fallback: '🏹' },
  { name: 'mrak_fire',        codepoint: '1f525',      fallback: '🔥' },
  { name: 'mrak_lightning',   codepoint: '26a1',       fallback: '⚡' },
  // ─── Creatures ──────────────────────────────────
  { name: 'mrak_butterfly',   codepoint: '1f98b',      fallback: '🦋' },
  { name: 'mrak_wolf',        codepoint: '1f43a',      fallback: '🐺' },
  { name: 'mrak_owl',         codepoint: '1f989',      fallback: '🦉' },
  { name: 'mrak_cat',         codepoint: '1f431',      fallback: '🐱' },
  { name: 'mrak_dragon',      codepoint: '1f409',      fallback: '🐉' },
  { name: 'mrak_unicorn',     codepoint: '1f984',      fallback: '🦄' },
  // ─── Elements ───────────────────────────────────
  { name: 'mrak_snowflake',   codepoint: '2744-fe0f',  fallback: '❄️' },
  { name: 'mrak_wave',        codepoint: '1f30a',      fallback: '🌊' },
  { name: 'mrak_vortex',      codepoint: '1f300',      fallback: '🌀' },
  { name: 'mrak_rain',        codepoint: '1f327-fe0f', fallback: '🌧️' },
  { name: 'mrak_mist',        codepoint: '1f32b-fe0f', fallback: '🌫️' },
  // ─── UI ─────────────────────────────────────────
  { name: 'mrak_music',       codepoint: '1f3b5',      fallback: '🎵' },
  { name: 'mrak_party',       codepoint: '1f389',      fallback: '🎉' },
  { name: 'mrak_chart',       codepoint: '1f4ca',      fallback: '📊' },
];

function delay(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

function fetchBuffer(url: string): Promise<Buffer | null> {
  return new Promise((resolve) => {
    const lib: typeof https | typeof http = url.startsWith('https') ? https : http;
    lib.get(url, { headers: { 'User-Agent': 'MrakBot/3.0' } }, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        // Follow redirect
        const redirect = res.headers.location;
        if (redirect) fetchBuffer(redirect).then(resolve);
        else resolve(null);
        return;
      }
      if (res.statusCode !== 200) { resolve(null); return; }
      const chunks: Buffer[] = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => resolve(Buffer.concat(chunks)));
      res.on('error', () => resolve(null));
    }).on('error', () => resolve(null));
  });
}

async function downloadEmoji(codepoint: string): Promise<Buffer | null> {
  // Try multiple CDN sources
  const urls = [
    `https://cdn.jsdelivr.net/npm/twemoji@14.0.2/assets/72x72/${codepoint}.png`,
    `https://twemoji.maxcdn.com/v/14.0.2/72x72/${codepoint}.png`,
    `https://raw.githubusercontent.com/twitter/twemoji/master/assets/72x72/${codepoint}.png`,
  ];
  for (const url of urls) {
    const buf = await fetchBuffer(url);
    if (buf && buf.length > 100) return buf;
  }
  return null;
}

export async function uploadAppEmojis(applicationId: string, token: string): Promise<void> {
  // Already uploaded?
  if (fs.existsSync(CACHE_FILE)) {
    try {
      const cached = JSON.parse(fs.readFileSync(CACHE_FILE, 'utf-8'));
      if (Object.keys(cached).length > 0) {
        setEmojiIds(cached);
        console.log(`${EMOJI_DEFS[0].fallback} Custom emojiji već uploadani (${Object.keys(cached).length} kom) — koristim cache\n`);
        return;
      }
    } catch { /* ignore */ }
  }

  console.log('\n🌸 ════════════════════════════════════ 🌸');
  console.log('  Uploadam custom emojije u Discord...');
  console.log(`  Ukupno: ${EMOJI_DEFS.length} emoji ikona`);
  console.log('🌸 ════════════════════════════════════ 🌸\n');

  const rest = new REST({ version: '10' }).setToken(token);
  const results: Record<string, string> = {};
  let uploaded = 0;
  let failed = 0;

  // Delete existing application emojis first (clean slate)
  try {
    const existing = await rest.get(`/applications/${applicationId}/emojis`) as { items?: any[] };
    const items = existing?.items ?? [];
    if (items.length > 0) {
      console.log(`🗑️  Brišem ${items.length} starih emojija...`);
      for (const em of items) {
        await rest.delete(`/applications/${applicationId}/emojis/${em.id}`).catch(() => {});
        await delay(200);
      }
    }
  } catch { /* ignore */ }

  for (const def of EMOJI_DEFS) {
    try {
      const buf = await downloadEmoji(def.codepoint);
      if (!buf) {
        console.log(`  ⚠️  Preskačem ${def.name} (download failed)`);
        failed++;
        continue;
      }

      const base64 = `data:image/png;base64,${buf.toString('base64')}`;
      const created = await rest.post(`/applications/${applicationId}/emojis`, {
        body: { name: def.name, image: base64 },
      }) as any;

      results[def.name] = created.id;
      uploaded++;
      process.stdout.write(`  ✅ ${def.fallback} ${def.name} (${uploaded}/${EMOJI_DEFS.length})\n`);
    } catch (err: any) {
      console.log(`  ❌ ${def.name}: ${err?.message ?? 'unknown error'}`);
      failed++;
    }

    // Respect Discord rate limits
    await delay(600);
  }

  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(CACHE_FILE, JSON.stringify(results, null, 2));
  setEmojiIds(results);

  console.log(`\n🌙 ════════════════════════════════════ 🌙`);
  console.log(`  ✅ Uploadano: ${uploaded} emojija`);
  console.log(`  ❌ Neuspješno: ${failed} emojija`);
  console.log(`  💾 Sačuvano u: data/app-emojis.json`);
  console.log(`🌙 ════════════════════════════════════ 🌙\n`);
}
