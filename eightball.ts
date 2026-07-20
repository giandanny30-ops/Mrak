import { SlashCommandBuilder, PermissionFlagsBits, ChatInputCommandInteraction, Client } from 'discord.js';
import { BotCommand } from '../../types';
import { successEmbed } from '../../utils/embed';
import { setGuildConfig } from '../../utils/storage';
import { WEAPONS, DARK, DIVIDERS, COMBO } from '../../utils/emojis';

const command: BotCommand = {
  data: new SlashCommandBuilder()
    .setName('setlogs')
    .setDescription('Podesi kanal za logove moderacije')
    .addChannelOption((o) => o.setName('kanal').setDescription('Kanal za logove').setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),

  async execute(interaction: ChatInputCommandInteraction) {
    const channel = interaction.options.getChannel('kanal', true);
    if (!interaction.guild) return;
    setGuildConfig(interaction.guild.id, { logChannel: channel.id });

    await interaction.reply({
      embeds: [
        successEmbed(
          [
            `${DIVIDERS.FLOWERS}`,
            ``,
            `${WEAPONS.SHIELD} Log kanal postavljen na ${channel.toString()}!`,
            `${DARK.CRESCENT} Ban, kick, timeout, warn — sve se loguje`,
            `${DARK.STAR} Embedi sa svim detaljima moderacije`,
          ].join('\n'),
          `${COMBO.SETUP_TITLE}  Log Podešavanje`
        ),
      ],
      ephemeral: true,
    });
  },
};

export default command;
