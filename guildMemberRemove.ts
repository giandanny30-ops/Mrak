/**
 * Dark-aesthetic emoji sistem za Mrak bot.
 * Svaki getter automatski vraća custom Discord emoji <:name:id>
 * kad je uploadovan, ili Unicode fallback ako nije.
 */
import { e } from './emojiLoader';

export const DARK = {
  get CRESCENT()    { return e('mrak_crescent',    '🌙'); },
  get MOON_NEW()    { return e('mrak_moon_new',    '🌑'); },
  get MOON_FULL()   { return e('mrak_moon_full',   '🌕'); },
  get MOON_WANING() { return e('mrak_moon_waning', '🌘'); },
  get MOON_WAXING() { return e('mrak_moon_waxing', '🌔'); },
  get STARS()       { return e('mrak_stars',       '✨'); },
  get STAR()        { return e('mrak_star',        '⭐'); },
  get STAR2()       { return e('mrak_star2',       '🌟'); },
  get SPARKLE()     { return e('mrak_sparkle',     '💫'); },
  get COMET()       { return e('mrak_comet',       '☄️'); },
  get SPACE()       { return e('mrak_space',       '🌌'); },
  get NIGHT()       { return e('mrak_night',       '🌃'); },
  get SHADOW()      { return e('mrak_moon_new',    '🌑'); },
  get VOID()        { return '🕳️'; },
  get INFINITY()    { return '♾️'; },
};

export const FLOWERS = {
  get SAKURA()    { return e('mrak_sakura',    '🌸'); },
  get ROSE()      { return e('mrak_rose',      '🌹'); },
  get HIBISCUS()  { return e('mrak_hibiscus',  '🌺'); },
  get SUNFLOWER() { return e('mrak_sunflower', '🌻'); },
  get BLOSSOM()   { return e('mrak_blossom',   '🌼'); },
  get BOUQUET()   { return e('mrak_bouquet',   '💐'); },
  get TULIP()     { return e('mrak_tulip',     '🌷'); },
  get LOTUS()     { return e('mrak_sakura',    '🌸'); },
  get LILY()      { return '⚜️'; },
};

export const NATURE = {
  get LEAF()      { return e('mrak_leaf',     '🌿'); },
  get LEAVES()    { return e('mrak_leaves',   '🍃'); },
  get SPROUT()    { return e('mrak_sprout',   '🌱'); },
  get HERB()      { return e('mrak_herb',     '🌾'); },
  get CLOVER()    { return e('mrak_clover',   '🍀'); },
  get MUSHROOM()  { return e('mrak_mushroom', '🍄'); },
  get MAPLE()     { return e('mrak_maple',    '🍁'); },
  get PINE()      { return '🌲'; },
  get TREE()      { return '🌳'; },
  get BAMBOO()    { return '🎋'; },
};

export const GEMS = {
  get DIAMOND()   { return e('mrak_diamond', '💎'); },
  get GEM()       { return e('mrak_crystal', '🔮'); },
  get CRYSTAL()   { return e('mrak_crystal', '🔮'); },
  get BLUE_DIAMOND() { return e('mrak_gem',  '💠'); },
  get SPARKLE()   { return e('mrak_stars',   '✨'); },
  get RING()      { return e('mrak_ring',    '💍'); },
  get CROWN()     { return e('mrak_crown',   '👑'); },
  get TROPHY()    { return e('mrak_trophy',  '🏆'); },
  get MEDAL()     { return '🎖️'; },
  get RIBBON()    { return '🎀'; },
};

export const HEARTS = {
  get PURPLE()    { return e('mrak_heart_purple',  '💜'); },
  get BLACK()     { return e('mrak_heart_black',   '🖤'); },
  get BLUE()      { return e('mrak_heart_blue',    '💙'); },
  get WHITE()     { return e('mrak_heart_white',   '🤍'); },
  get PINK()      { return e('mrak_heart_pink',    '🩷'); },
  get SPARKLE()   { return e('mrak_heart_sparkle', '💖'); },
  get GROWING()   { return e('mrak_heart_sparkle', '💗'); },
  get REVOLVING() { return e('mrak_heart_sparkle', '💞'); },
  get BROKEN()    { return e('mrak_heart_broken',  '💔'); },
  get MENDING()   { return '❤️‍🩹'; },
};

export const WEAPONS = {
  get SWORD()     { return e('mrak_sword',   '⚔️'); },
  get DAGGER()    { return e('mrak_dagger',  '🗡️'); },
  get SHIELD()    { return e('mrak_shield',  '🛡️'); },
  get BOW()       { return e('mrak_bow',     '🏹'); },
  get TRIDENT()   { return '🔱'; },
  get MAGIC()     { return e('mrak_wand',    '🪄'); },
  get BOMB()      { return '💣'; },
  get HAMMER()    { return e('mrak_hammer',  '🔨'); },
  get AXE()       { return '🪓'; },
};

export const CREATURES = {
  get DRAGON()    { return e('mrak_dragon',    '🐉'); },
  get BUTTERFLY() { return e('mrak_butterfly', '🦋'); },
  get WOLF()      { return e('mrak_wolf',      '🐺'); },
  get OWL()       { return e('mrak_owl',       '🦉'); },
  get CAT()       { return e('mrak_cat',       '🐱'); },
  get SNAKE()     { return '🐍'; },
  get SPIDER()    { return '🕷️'; },
  get UNICORN()   { return e('mrak_unicorn',   '🦄'); },
  get GHOST()     { return '👻'; },
  get SKULL()     { return '💀'; },
  get DEMON()     { return '👹'; },
  get ANGEL()     { return '👼'; },
  get DEVIL()     { return '😈'; },
};

export const MAGIC = {
  get CRYSTAL_BALL() { return e('mrak_crystal',  '🔮'); },
  get STARS()        { return e('mrak_stars',    '✨'); },
  get SPARKLES()     { return e('mrak_sparkle',  '💫'); },
  get FIRE()         { return e('mrak_fire',     '🔥'); },
  get LIGHTNING()    { return e('mrak_lightning','⚡'); },
  get TORNADO()      { return '🌪️'; },
  get WAVE()         { return e('mrak_wave',     '🌊'); },
  get VORTEX()       { return e('mrak_vortex',   '🌀'); },
  get RAIN()         { return e('mrak_rain',     '🌧️'); },
  get SNOW()         { return e('mrak_snowflake','❄️'); },
  get MIST()         { return e('mrak_mist',     '🌫️'); },
};

export const UI = {
  get MUSIC()    { return e('mrak_music',  '🎵'); },
  get PARTY()    { return e('mrak_party',  '🎉'); },
  get GIFT()     { return '🎁'; },
  get DRINK()    { return '🍹'; },
  get ORANGE()   { return '🍊'; },
  get CLOCK()    { return '🕐'; },
  get CALENDAR() { return '📅'; },
  get LINK()     { return '🔗'; },
  get CHART()    { return e('mrak_chart',  '📊'); },
  get SETTINGS() { return '⚙️'; },
  get SEARCH()   { return '🔍'; },
  get PIN()      { return '📌'; },
  get BOOKMARK() { return '🔖'; },
  get FLAG()     { return '🚩'; },
  get GLOBE()    { return '🌐'; },
};

export const STATUS = {
  get SUCCESS()  { return '✅'; },
  get ERROR()    { return '❌'; },
  get WARN()     { return '⚠️'; },
  get INFO()     { return 'ℹ️'; },
  get QUESTION() { return '❓'; },
  get LOADING()  { return '⏳'; },
  get DONE()     { return '✔️'; },
  get LOCK()     { return '🔒'; },
  get UNLOCK()   { return '🔓'; },
  get BELL()     { return '🔔'; },
  get MUTE()     { return '🔕'; },
  get UNMUTE()   { return '🔊'; },
};

export const MOD = {
  get BAN()     { return e('mrak_hammer',  '🔨'); },
  get KICK()    { return e('mrak_bow',     '🥾'); },
  get TIMEOUT() { return '⏰'; },
  get UNMUTE()  { return '🔊'; },
  get WARN()    { return '⚠️'; },
  get CLEAR()   { return '🗑️'; },
  get LOG()     { return '📋'; },
  get EYE()     { return '👁️'; },
  get GAVEL()   { return e('mrak_hammer',  '⚖️'); },
};

/** Dekorativni razdjelnici */
export const DIVIDERS = {
  get STARS()   { return `${e('mrak_stars','✨')} ────────── ${e('mrak_stars','✨')}`; },
  get FLOWERS() { return `${e('mrak_sakura','🌸')} ・ ${e('mrak_sakura','🌸')} ・ ${e('mrak_sakura','🌸')}`; },
  get MOONS()   { return `${e('mrak_crescent','🌙')} ‧₊˚ ${e('mrak_moon_full','🌕')} ˚₊‧ ${e('mrak_crescent','🌙')}`; },
  get GEMS()    { return `${e('mrak_diamond','💎')}━━━━━━━━━━━━${e('mrak_diamond','💎')}`; },
  get DARK()    { return '═══════════════'; },
  get ELEGANT() { return `${e('mrak_crescent','🌙')} ─────────── ${e('mrak_crescent','🌙')}`; },
  get SPARKLE() { return `${e('mrak_stars','✨')} ────────── ${e('mrak_stars','✨')}`; },
  get LEAF()    { return `${e('mrak_leaves','🍃')} ─────────── ${e('mrak_leaves','🍃')}`; },
};

/** Combo naslovi za embede */
export const COMBO = {
  get WELCOME_TITLE() { return `${e('mrak_sakura','🌸')} ${e('mrak_stars','✨')} ${e('mrak_sakura','🌸')}`; },
  get BAN_TITLE()     { return `${e('mrak_sword','⚔️')} ${e('mrak_hammer','🔨')} ${e('mrak_sword','⚔️')}`; },
  get KICK_TITLE()    { return `${e('mrak_bow','🏹')} ${e('mrak_dragon','🐉')} ${e('mrak_bow','🏹')}`; },
  get TIMEOUT_TITLE() { return `⏰ ${e('mrak_crescent','🌙')} ⏰`; },
  get WARN_TITLE()    { return `⚠️ ${e('mrak_crescent','🌙')} ⚠️`; },
  get LOG_TITLE()     { return `📋 ${e('mrak_crystal','🔮')} 📋`; },
  get HELP_TITLE()    { return `${e('mrak_crystal','🔮')} ${e('mrak_stars','✨')} ${e('mrak_crystal','🔮')}`; },
  get SERVER_TITLE()  { return `${e('mrak_space','🌌')} ${e('mrak_crown','👑')} ${e('mrak_space','🌌')}`; },
  get USER_TITLE()    { return `${e('mrak_sakura','🌸')} ${e('mrak_diamond','💎')} ${e('mrak_sakura','🌸')}`; },
  get POLL_TITLE()    { return `${e('mrak_chart','📊')} ${e('mrak_stars','✨')} ${e('mrak_chart','📊')}`; },
  get SETUP_TITLE()   { return `⚙️ ${e('mrak_crystal','🔮')} ⚙️`; },
};
