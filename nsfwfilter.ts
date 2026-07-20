import { SlashCommandBuilder, ChatInputCommandInteraction, Client, EmbedBuilder } from 'discord.js';
import { BotCommand } from '../../types';
import { COLORS, SERVER_NAME, BOT_VERSION } from '../../config';
import { DARK, FLOWERS, DIVIDERS, UI, MAGIC } from '../../utils/emojis';

const command: BotCommand = {
  data: new SlashCommandBuilder()
    .setName('poll')
    .setDescription('Pravi anketu')
    .addStringOption((o) => o.setName('pitanje').setDescription('Pitanje').setRequired(true))
    .addStringOption((o) => o.setName('opcija1').setDescription('Prva opcija').setRequired(true))
    .addStringOption((o) => o.setName('opcija2').setDescription('Druga opcija').setRequired(true))
    .addStringOption((o) => o.setName('opcija3').setDescription('Treća opcija').setRequired(false))
    .addStringOption((o) => o.setName('opcija4').setDescription('Četvrta opcija').setRequired(false)),

  async execute(interaction: ChatInputCommandInteraction) {
    const question = interaction.options.getString('pitanje', true);
    const options = [
      interaction.options.getString('opcija1', true),
      interaction.options.getString('opcija2', true),
      interaction.options.getString('opcija3'),
      interaction.options.getString('opcija4'),
    ].filter((o): o is string => o !== null);

    const REACTIONS = ['1️⃣', '2️⃣', '3️⃣', '4️⃣'];
    const optionLines = options.map((o, i) => `${REACTIONS[i]} ${FLOWERS.SAKURA} **${o}**`).join('\n');

    const embed = new EmbedBuilder()
      .setColor(COLORS.PRIMARY)
      .setTitle(`${UI.CHART} ${MAGIC.SPARKLES} Anketa`)
      .setDescription(
        [
          `${DIVIDERS.FLOWERS}`,
          ``,
          `${DARK.CRESCENT} **${question}**`,
          ``,
          `${DIVIDERS.ELEGANT}`,
          ``,
          optionLines,
          ``,
          `${DIVIDERS.MOONS}`,
        ].join('\n')
      )
      .setFooter({
        text: `${DARK.MOON_FULL} Anketa od ${interaction.user.tag} | ${SERVER_NAME} • ${BOT_VERSION}`,
      })
      .setTimestamp();

    const msg = await interaction.reply({ embeds: [embed], fetchReply: true });
    for (let i = 0; i < options.length; i++) await msg.react(REACTIONS[i]);
  },
};

export default command;
