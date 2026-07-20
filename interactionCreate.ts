import * as fs from 'fs';
import * as path from 'path';
import {
  StorageData, GuildConfig, WarnEntry,
  FishingData, FishEntry, MarriageData, PendingProposal, NsfwFilterConfig,
} from '../types';

const DATA_DIR  = path.join(__dirname, '../../data');
const DATA_FILE = path.join(DATA_DIR, 'storage.json');

const DEFAULT: StorageData = {
  guilds: {},
  warns: {},
  fishing: {},
  marriages: {},
  proposals: {},
};

function load(): StorageData {
  try {
    if (!fs.existsSync(DATA_FILE)) return { ...DEFAULT };
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as StorageData;
    return {
      guilds:    parsed.guilds    ?? {},
      warns:     parsed.warns     ?? {},
      fishing:   parsed.fishing   ?? {},
      marriages: parsed.marriages ?? {},
      proposals: parsed.proposals ?? {},
    };
  } catch { return { ...DEFAULT }; }
}

function save(data: StorageData): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// ─── Guild Config ────────────────────────────────────────
export function getGuildConfig(guildId: string): GuildConfig {
  const d = load();
  return d.guilds[guildId] ?? {};
}

export function setGuildConfig(guildId: string, cfg: Partial<GuildConfig>): void {
  const d = load();
  d.guilds[guildId] = { ...(d.guilds[guildId] ?? {}), ...cfg };
  save(d);
}

// ─── Warns ───────────────────────────────────────────────
export function addWarn(guildId: string, userId: string, entry: WarnEntry): void {
  const d = load();
  if (!d.warns[guildId]) d.warns[guildId] = {};
  if (!d.warns[guildId][userId]) d.warns[guildId][userId] = [];
  d.warns[guildId][userId].push(entry);
  save(d);
}

export function getWarns(guildId: string, userId: string): WarnEntry[] {
  return load().warns[guildId]?.[userId] ?? [];
}

export function clearWarns(guildId: string, userId: string): void {
  const d = load();
  if (d.warns[guildId]) delete d.warns[guildId][userId];
  save(d);
}

// ─── Fishing ─────────────────────────────────────────────
export function getFishingData(userId: string): FishingData {
  const d = load();
  return d.fishing[userId] ?? { coins: 0, totalCaught: 0, inventory: [], lastFished: 0 };
}

export function saveFishingData(userId: string, data: FishingData): void {
  const d = load();
  d.fishing[userId] = data;
  save(d);
}

export function addFishToInventory(userId: string, fish: FishEntry): void {
  const d = load();
  if (!d.fishing[userId]) d.fishing[userId] = { coins: 0, totalCaught: 0, inventory: [], lastFished: 0 };
  const fd = d.fishing[userId];
  const existing = fd.inventory.find(f => f.name === fish.name);
  if (existing) existing.count++;
  else fd.inventory.push({ ...fish, count: 1 });
  fd.totalCaught++;
  fd.coins += fish.coins;
  fd.lastFished = Date.now();
  save(d);
}

// ─── Marriage ────────────────────────────────────────────
export function getMarriage(userId: string): MarriageData | null {
  return load().marriages[userId] ?? null;
}

export function setMarriage(userId: string, data: MarriageData): void {
  const d = load();
  d.marriages[userId] = data;
  save(d);
}

export function deleteMarriage(userId: string): void {
  const d = load();
  delete d.marriages[userId];
  save(d);
}

export function getProposal(toId: string): PendingProposal | null {
  return load().proposals[toId] ?? null;
}

export function setProposal(toId: string, proposal: PendingProposal): void {
  const d = load();
  d.proposals[toId] = proposal;
  save(d);
}

export function deleteProposal(toId: string): void {
  const d = load();
  delete d.proposals[toId];
  save(d);
}
