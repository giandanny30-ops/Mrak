import * as fs from 'fs';
import * as path from 'path';

const CACHE_FILE = path.join(__dirname, '../../data/app-emojis.json');

let _emojiIds: Record<string, string> = {};
let _loaded = false;

export function loadEmojiIds(): void {
  try {
    if (fs.existsSync(CACHE_FILE)) {
      _emojiIds = JSON.parse(fs.readFileSync(CACHE_FILE, 'utf-8'));
      _loaded = true;
      console.log(`✨ Učitano ${Object.keys(_emojiIds).length} custom emojija iz cache-a`);
    }
  } catch {
    _emojiIds = {};
  }
}

export function setEmojiIds(ids: Record<string, string>): void {
  _emojiIds = ids;
  _loaded = true;
}

/** Vraća custom emoji <:name:id> ako postoji, inače fallback Unicode */
export function e(name: string, fallback: string): string {
  if (_loaded) {
    const id = _emojiIds[name];
    if (id) return `<:${name}:${id}>`;
  }
  return fallback;
}

export function hasCustomEmojis(): boolean {
  return _loaded && Object.keys(_emojiIds).length > 0;
}
