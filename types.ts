import {
  ChatInputCommandInteraction, SlashCommandBuilder,
  EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle,
} from 'discord.js';
import { BotCommand } from '../../types';
import { getFishingData, addFishToInventory, saveFishingData } from '../../utils/storage';
import { COLORS } from '../../config';
import { DARK, GEMS, NATURE, CREATURES, DIVIDERS } from '../../utils/emojis';

const COOLDOWN_MS = 5 * 60 * 1000; // 5 minuta

interface FishDef {
  name: string;
  emoji: string;
  rarity: 'obicna' | 'neobicna' | 'rijetka' | 'epska' | 'legendarna';
  coins: number;
  weight: number;
  icon: string;
}

const FISH_TABLE: FishDef[] = [
  // ─── Obična ────────────────────────────────────────────────
  { name: 'Sitan šaran',    emoji: '🐟', rarity: 'obicna',     coins: 5,   weight: 35, icon: 'https://img.icons8.com/fluency/96/fish.png' },
  { name: 'Potočna pastrmka',emoji: '🐠', rarity: 'obicna',    coins: 8,   weight: 30, icon: 'https://img.icons8.com/fluency/96/tropical-fish.png' },
  { name: 'Riječni rak',    emoji: '🦀', rarity: 'obicna',     coins: 10,  weight: 20, icon: 'https://img.icons8.com/fluency/96/crab.png' },
  { name: 'Stara čizma',    emoji: '👟', rarity: 'obicna',     coins: 1,   weight: 10, icon: 'https://img.icons8.com/fluency/96/sneaker.png' },
  { name: 'Alga',           emoji: '🌿', rarity: 'obicna',     coins: 2,   weight: 10, icon: 'https://img.icons8.com/fluency/96/seaweed.png' },
  // ─── Neobična ──────────────────────────────────────────────
  { name: 'Smuđ',           emoji: '🐡', rarity: 'neobicna',   coins: 25,  weight: 18, icon: 'https://img.icons8.com/fluency/96/blowfish.png' },
  { name: 'Zlatni šaran',   emoji: '🐙', rarity: 'neobicna',   coins: 30,  weight: 12, icon: 'https://img.icons8.com/fluency/96/octopus.png' },
  { name: 'Som',            emoji: '🦑', rarity: 'neobicna',   coins: 35,  weight: 10, icon: 'https://img.icons8.com/fluency/96/squid.png' },
  { name: 'Rakušica',       emoji: '🦞', rarity: 'neobicna',   coins: 40,  weight: 8,  icon: 'https://img.icons8.com/fluency/96/lobster.png' },
  // ─── Rijetka ───────────────────────────────────────────────
  { name: 'Jezerska štuka', emoji: '🐬', rarity: 'rijetka',    coins: 75,  weight: 6,  icon: 'https://img.icons8.com/fluency/96/dolphin.png' },
  { name: 'Bijeli losos',   emoji: '🐳', rarity: 'rijetka',    coins: 90,  weight: 4,  icon: 'https://img.icons8.com/fluency/96/whale.png' },
  { name: 'Morska zvezda',  emoji: '⭐', rarity: 'rijetka',    coins: 100, weight: 3,  icon: 'https://img.icons8.com/fluency/96/star.png' },
  // ─── Epska ─────────────────────────────────────────────────
  { name: 'Zmajeva riba',   emoji: '🐉', rarity: 'epska',      coins: 250, weight: 2,  icon: 'https://img.icons8.com/fluency/96/dragon.png' },
  { name: 'Kristalna riba', emoji: '💎', rarity: 'epska',      coins: 300, weight: 1,  icon: 'https://img.icons8.com/fluency/96/diamond.png' },
  // ─── Legendarna ────────────────────────────────────────────
  { name: 'Zlatna riba',    emoji: '🌟', rarity: 'legendarna', coins: 1000, weight: 0.3, icon: 'https://img.icons8.com/fluency/96/star.png' },
  { name: 'Besmrtna riba',  emoji: '✨', rarity: 'legendarna', coins: 2000, weight: 0.1, icon: 'https://img.icons8.com/fluency/96/sparkles.png' },
];

function pickFish(): FishDef {
  const total = FISH_TABLE.reduce((s, f) => s + f.weight, 0);
  let r = Math.random() * total;
  for (const fish of FISH_TABLE) {
    r -= fish.weight;
    if (r <= 0) return fish;
  }
  return FISH_TABLE[0];
}

const RARITY_COLOR: Record<string, number> = {
  obicna:    0x9e9e9e,
  neobicna:  0x4caf50,
  rijetka:   0x2196f3,
  epska:     0x9c27b0,
  legendarna: 0xffd700,
};

const RARITY_LABEL: Record<string, string> = {
  obicna:    '⚪ Obična',
  neobicna:  '🟢 Neobična',
  rijetka:   '🔵 Rijetka',
  epska:     '🟣 Epska',
  legendarna:'🌟 Legendarna',
};

const RARITY_MSG: Record<string, string> = {
  obicna:    'Ulovio si nešto...',
  neobicna:  'Nije loše! Dobra riba!',
  rijetka:   '🌸 Rijetka riba! Odlično!',
  epska:     `${DARK.SPARKLE} Epski ulov! Nevjerovatno!`,
  legendarna:`${DARK.STARS} LEGENDARNI ULOV! 🔮✨`,
};

const command: BotCommand = {
  data: new SlashCommandBuilder()
    .setName('pecanje')
    .setDescription('🎣 Sistem pecanja ribe')
    .addSubcommand(s => s.setName('peci').setDescription('🎣 Baci udicu i ulovi ribu'))
    .addSubcommand(s => s.setName('inventar').setDescription('🐟 Pregledaj ulovljene ribe'))
    .addSubcommand(s => s.setName('profil').setDescription('📊 Tvoj ribolovni profil'))
    .addSubcommand(s => s.setName('top').setDescription('🏆 Ljestvica najboljihribara')),

  async execute(interaction: ChatInputCommandInteraction) {
    const sub  = interaction.options.getSubcommand();
    const user = interaction.user;

    if (sub === 'peci') {
      const data = getFishingData(user.id);
      const remaining = COOLDOWN_MS - (Date.now() - (data.lastFished ?? 0));

      if (remaining > 0) {
        const mins = Math.ceil(remaining / 60000);
        const secs = Math.ceil((remaining % 60000) / 1000);
        const embed = new EmbedBuilder()
          .setColor(COLORS.WARNING)
          .setTitle(`${DARK.CRESCENT} Baci tek za malo...`)
          .setThumbnail('https://img.icons8.com/fluency/96/hourglass.png')
          .setDescription(
            `${DARK.STARS} Štap se još odmara!\n\n` +
            `⏳ Sljedeće pecanje za: **${mins}m ${secs}s**`
          )
          .setFooter({ text: '🌙 Mrak Fishing' });
        return interaction.reply({ embeds: [embed], ephemeral: true });
      }

      await interaction.deferReply();
      // Suspense pauza
      await new Promise(r => setTimeout(r, 2000));

      const fish = pickFish();
      addFishToInventory(user.id, {
        name: fish.name, emoji: fish.emoji,
        rarity: fish.rarity, coins: fish.coins, count: 1, icon: fish.icon,
      });

      const updatedData = getFishingData(user.id);
      const isLegendary = fish.rarity === 'legendarna';
      const isEpic      = fish.rarity === 'epska';

      const embed = new EmbedBuilder()
        .setColor(RARITY_COLOR[fish.rarity] ?? COLORS.PRIMARY)
        .setTitle(`${fish.emoji} ${RARITY_MSG[fish.rarity]}`)
        .setThumbnail(fish.icon)
        .setDescription(
          `${DIVIDERS.STARS}\n` +
          `${DARK.STARS} ${user} je ulovio/la:\n\n` +
          `## ${fish.emoji} **${fish.name}**\n` +
          `${DIVIDERS.DARK}\n`
        )
        .addFields(
          { name: `${GEMS.DIAMOND} Rijetnost`, value: RARITY_LABEL[fish.rarity], inline: true },
          { name: `💰 Novčići`,               value: `+**${fish.coins}** coins`, inline: true },
          { name: `🏦 Ukupno`,                value: `**${updatedData.coins}** coins`, inline: true },
          { name: `${DARK.MOON_FULL} Ukupan ulov`, value: `**${updatedData.totalCaught}** riba`, inline: true },
        )
        .setFooter({ text: '🌙 Mrak Fishing • Cooldown: 5 minuta' })
        .setTimestamp();

      if (isLegendary || isEpic) {
        embed.setImage('https://img.icons8.com/fluency/128/trophy.png');
      }

      return interaction.editReply({ embeds: [embed] });
    }

    if (sub === 'inventar') {
      const data = getFishingData(user.id);
      const inv  = data.inventory;

      if (!inv.length) {
        const embed = new EmbedBuilder()
          .setColor(COLORS.INFO)
          .setTitle(`${DARK.CRESCENT} Prazan inventar`)
          .setThumbnail('https://img.icons8.com/fluency/96/fishing-rod.png')
          .setDescription(
            `${DARK.STARS} ${user}, još nisi ulovio/la ništa!\n\n` +
            `Koristi \`/pecanje peci\` da počneš!`
          )
          .setFooter({ text: '🌙 Mrak Fishing' });
        return interaction.reply({ embeds: [embed] });
      }

      const byRarity = ['legendarna','epska','rijetka','neobicna','obicna'];
      const sorted = [...inv].sort(
        (a,b) => byRarity.indexOf(a.rarity) - byRarity.indexOf(b.rarity)
      );

      const lines = sorted
        .map(f => `${f.emoji} **${f.name}** — ${RARITY_LABEL[f.rarity]} — ×${f.count}`)
        .join('\n');

      const embed = new EmbedBuilder()
        .setColor(COLORS.PRIMARY)
        .setTitle(`${NATURE.LEAF} Inventar — ${user.username}`)
        .setThumbnail('https://img.icons8.com/fluency/96/fish.png')
        .setDescription(`${DIVIDERS.STARS}\n${lines}\n${DIVIDERS.DARK}`)
        .addFields(
          { name: '💰 Coins', value: `**${data.coins}**`, inline: true },
          { name: '🐟 Uhvaćeno', value: `**${data.totalCaught}**`, inline: true },
          { name: '🎣 Vrsta',   value: `**${inv.length}**`, inline: true },
        )
        .setFooter({ text: '🌙 Mrak Fishing' })
        .setTimestamp();

      return interaction.reply({ embeds: [embed] });
    }

    if (sub === 'profil') {
      const data = getFishingData(user.id);
      const legendary = data.inventory.find(f => f.rarity === 'legendarna');
      const rank =
        data.totalCaught >= 500 ? '👑 Legendarni ribar'
        : data.totalCaught >= 100 ? '🌟 Iskusni ribar'
        : data.totalCaught >= 50  ? '🔮 Napredni ribar'
        : data.totalCaught >= 10  ? '🌿 Početnik'
        : '🌱 Novajlija';

      const embed = new EmbedBuilder()
        .setColor(COLORS.PRIMARY)
        .setTitle(`🎣 Ribolovni profil — ${user.username}`)
        .setThumbnail('https://img.icons8.com/fluency/96/fishing-rod.png')
        .setDescription(`${DIVIDERS.MOONS}`)
        .addFields(
          { name: `${GEMS.CROWN} Rang`,       value: rank,                          inline: true },
          { name: '💰 Coins',                  value: `**${data.coins}**`,           inline: true },
          { name: '🐟 Ukupno ulovljeno',       value: `**${data.totalCaught}**`,     inline: true },
          { name: '🎯 Vrsta riba',             value: `**${data.inventory.length}**`,inline: true },
          { name: `${DARK.SPARKLE} Najrjeđa`, value: legendary ? `${legendary.emoji} ${legendary.name}` : 'Nema još', inline: true },
          { name: '⏰ Zadnje pecanje',         value: data.lastFished ? `<t:${Math.floor(data.lastFished/1000)}:R>` : 'Nikad', inline: true },
        )
        .setFooter({ text: '🌙 Mrak Fishing' })
        .setTimestamp();

      return interaction.reply({ embeds: [embed] });
    }

    if (sub === 'top') {
      const embed = new EmbedBuilder()
        .setColor(COLORS.PRIMARY)
        .setTitle(`🏆 Top Ribari`)
        .setThumbnail('https://img.icons8.com/fluency/96/trophy.png')
        .setDescription(`${DIVIDERS.GEMS}\nRang lista uskoro...\n${DIVIDERS.GEMS}`)
        .setFooter({ text: '🌙 Mrak Fishing' });
      return interaction.reply({ embeds: [embed] });
    }
  },
};

export default command;
