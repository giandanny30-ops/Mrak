import { SlashCommandBuilder, ChatInputCommandInteraction, Client, EmbedBuilder } from 'discord.js';
import { BotCommand } from '../../types';
import { COLORS, SERVER_NAME, BOT_VERSION } from '../../config';
import { DARK, GEMS, MAGIC, DIVIDERS } from '../../utils/emojis';

const command: BotCommand = {
  data: new SlashCommandBuilder()
    .setName('coinflip')
    .setDescription('Baci novčić — pismo ili glava?'),

  async execute(interaction: ChatInputCommandInteraction) {
    const isHeads = Math.random() < 0.5;
    const result = isHeads
      ? `${GEMS.CROWN} **Glava!**`
      : `🪙 **Pismo!**`;

    const embed = new EmbedBuilder()
      .setColor(isHeads ? COLORS.SUCCESS : COLORS.PRIMARY)
      .setTitle(`🪙 ${DARK.CRESCENT} Coinflip ${DARK.CRESCENT}`)
      .setDescription(
        [
          `${DIVIDERS.MOONS}`,
          ``,
          `${MAGIC.SPARKLES} Novčić je bačen u zrak...`,
          `${DARK.STAR} I pao je na...`,
          ``,
          `${DIVIDERS.ELEGANT}`,
          ``,
          `# ${result}`,
          ``,
          `${DIVIDERS.MOONS}`,
        ].join('\n')
      )
      .setFooter({
        text: `${DARK.MOON_FULL} Bacio/la ${interaction.user.tag} | ${SERVER_NAME} • ${BOT_VERSION}`,
      })
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};

export default command;
