import { SlashCommandBuilder, PermissionFlagsBits, ChatInputCommandInteraction, Client } from 'discord.js';
import { BotCommand } from '../../types';
import { successEmbed } from '../../utils/embed';
import { setGuildConfig } from '../../utils/storage';
import { FLOWERS, DARK, DIVIDERS, COMBO } from '../../utils/emojis';

const command: BotCommand = {
  data: new SlashCommandBuilder()
    .setName('setwelcome')
    .setDescription('Podesi welcome kanal')
    .addChannelOption((o) => o.setName('kanal').setDescription('Kanal za welcome poruke').setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),

  async execute(interaction: ChatInputCommandInteraction) {
    const channel = interaction.options.getChannel('kanal', true);
    if (!interaction.guild) return;
    setGuildConfig(interaction.guild.id, { welcomeChannel: channel.id });

    await interaction.reply({
      embeds: [
        successEmbed(
          [
            `${DIVIDERS.FLOWERS}`,
            ``,
            `${FLOWERS.SAKURA} Welcome kanal postavljen na ${channel.toString()}!`,
            `${DARK.CRESCENT} Novi članovi dobijaju embed sa dugmadima`,
            `${DARK.STAR} Avatar, broj članova i info su automatski`,
          ].join('\n'),
          `${COMBO.WELCOME_TITLE}  Welcome Podešavanje`
        ),
      ],
      ephemeral: true,
    });
  },
};

export default command;
