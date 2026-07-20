import { SlashCommandBuilder, PermissionFlagsBits, ChatInputCommandInteraction, Client } from 'discord.js';
import { BotCommand } from '../../types';
import { successEmbed } from '../../utils/embed';
import { setGuildConfig } from '../../utils/storage';
import { NATURE, DARK, DIVIDERS, COMBO, HEARTS } from '../../utils/emojis';

const command: BotCommand = {
  data: new SlashCommandBuilder()
    .setName('setgoodbye')
    .setDescription('Podesi goodbye kanal')
    .addChannelOption((o) => o.setName('kanal').setDescription('Kanal za goodbye poruke').setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),

  async execute(interaction: ChatInputCommandInteraction) {
    const channel = interaction.options.getChannel('kanal', true);
    if (!interaction.guild) return;
    setGuildConfig(interaction.guild.id, { goodbyeChannel: channel.id });

    await interaction.reply({
      embeds: [
        successEmbed(
          [
            `${DIVIDERS.FLOWERS}`,
            ``,
            `${NATURE.LEAF} Goodbye kanal postavljen na ${channel.toString()}!`,
            `${HEARTS.BROKEN} Poruka se šalje kad neko napusti server`,
            `${DARK.CRESCENT} Embed sa avatarem i brojem članova`,
          ].join('\n'),
          `${COMBO.WELCOME_TITLE}  Goodbye Podešavanje`
        ),
      ],
      ephemeral: true,
    });
  },
};

export default command;
