import { SlashCommandBuilder, ChatInputCommandInteraction, Client, EmbedBuilder, GuildMember } from 'discord.js';
import { BotCommand } from '../../types';
import { COLORS, SERVER_NAME, BOT_VERSION } from '../../config';
import { DARK, FLOWERS, GEMS, NATURE, HEARTS, DIVIDERS, COMBO, UI, MAGIC } from '../../utils/emojis';

const command: BotCommand = {
  data: new SlashCommandBuilder()
    .setName('userinfo')
    .setDescription('Prikazuje informacije o korisniku')
    .addUserOption((o) => o.setName('korisnik').setDescription('Korisnik (opciono)').setRequired(false)),

  async execute(interaction: ChatInputCommandInteraction) {
    const targetMember = (interaction.options.getMember('korisnik') as GuildMember | null) ?? (interaction.member as GuildMember);
    const user = targetMember.user;

    const roles = targetMember.roles.cache
      .filter((r) => r.id !== interaction.guild?.id)
      .sort((a, b) => b.position - a.position)
      .map((r) => r.toString())
      .slice(0, 8);

    const joinedAt = targetMember.joinedAt
      ? `<t:${Math.floor(targetMember.joinedAt.getTime() / 1000)}:R>`
      : 'Nepoznato';
    const createdAt = `<t:${Math.floor(user.createdAt.getTime() / 1000)}:R>`;
    const isBot = user.bot ? `${MAGIC.SPARKLES} Bot` : `${FLOWERS.SAKURA} Korisnik`;
    const boostStatus = targetMember.premiumSince
      ? `<t:${Math.floor(targetMember.premiumSince.getTime() / 1000)}:R>`
      : `${NATURE.LEAF} Ne boostuje`;

    const embed = new EmbedBuilder()
      .setColor(COLORS.PRIMARY)
      .setTitle(`${COMBO.USER_TITLE}  ${user.tag}`)
      .setDescription(`${DIVIDERS.FLOWERS}\n`)
      .setThumbnail(user.displayAvatarURL({ size: 256 }))
      .addFields(
        {
          name: `${GEMS.DIAMOND} ID`,
          value: `\`${user.id}\``,
          inline: true,
        },
        {
          name: `${MAGIC.SPARKLES} Tip`,
          value: isBot,
          inline: true,
        },
        {
          name: `${GEMS.CROWN} Najviša uloga`,
          value: targetMember.roles.highest.toString(),
          inline: true,
        },
        {
          name: `${DARK.CRESCENT} Nalog kreiran`,
          value: createdAt,
          inline: true,
        },
        {
          name: `${FLOWERS.SAKURA} Pridružio/la se`,
          value: joinedAt,
          inline: true,
        },
        {
          name: `${HEARTS.PURPLE} Server Boost`,
          value: boostStatus,
          inline: true,
        },
        {
          name: `${DARK.STAR} Uloge (${roles.length})`,
          value: roles.length > 0 ? roles.join(' ') : `${NATURE.LEAF} Nema uloga`,
          inline: false,
        },
        {
          name: `${DIVIDERS.GEMS}`,
          value: `${UI.CALENDAR} Profil od ${user.tag}`,
          inline: false,
        }
      )
      .setFooter({
        text: `${DARK.MOON_FULL} ${SERVER_NAME} • ${BOT_VERSION}`,
      })
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};

export default command;
