import { SlashCommandBuilder, ChatInputCommandInteraction, Client, EmbedBuilder } from 'discord.js';
import { BotCommand } from '../../types';
import { COLORS, SERVER_NAME, BOT_VERSION } from '../../config';
import { DARK, FLOWERS, GEMS, DIVIDERS, COMBO } from '../../utils/emojis';

const command: BotCommand = {
  data: new SlashCommandBuilder()
    .setName('avatar')
    .setDescription('Prikazuje avatar korisnika')
    .addUserOption((o) => o.setName('korisnik').setDescription('Korisnik (opciono)').setRequired(false)),

  async execute(interaction: ChatInputCommandInteraction) {
    const user = interaction.options.getUser('korisnik') ?? interaction.user;
    const avatarUrl = user.displayAvatarURL({ size: 512 });

    const embed = new EmbedBuilder()
      .setColor(COLORS.PRIMARY)
      .setTitle(`${COMBO.USER_TITLE}  ${user.tag}`)
      .setDescription(
        [
          `${DIVIDERS.FLOWERS}`,
          ``,
          `${FLOWERS.SAKURA} Avatar od **${user.tag}**`,
          `${GEMS.DIAMOND} [Otvori u punoj veličini](${avatarUrl})`,
          ``,
          `${DIVIDERS.MOONS}`,
        ].join('\n')
      )
      .setImage(avatarUrl)
      .setFooter({
        text: `${DARK.MOON_FULL} ${SERVER_NAME} • ${BOT_VERSION}`,
      })
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};

export default command;
