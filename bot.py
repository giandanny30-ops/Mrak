import { ChatInputCommandInteraction, SlashCommandBuilder, EmbedBuilder, User } from 'discord.js';
import { BotCommand } from '../../types';
import { getMarriage } from '../../utils/storage';
import { COLORS } from '../../config';
import { HEARTS, FLOWERS, DARK, GEMS, DIVIDERS } from '../../utils/emojis';

const command: BotCommand = {
  data: new SlashCommandBuilder()
    .setName('brak')
    .setDescription('💑 Provjeri status braka')
    .addUserOption(o =>
      o.setName('korisnik')
       .setDescription('Čiji brak da provjeriš? (ostavi prazno = tvoj)')
       .setRequired(false)
    ),

  async execute(interaction: ChatInputCommandInteraction) {
    const target = interaction.options.getUser('korisnik') ?? interaction.user;
    const marriage = getMarriage(target.id);

    if (!marriage) {
      const isSelf = target.id === interaction.user.id;
      const embed = new EmbedBuilder()
        .setColor(COLORS.INFO)
        .setTitle(`${HEARTS.BROKEN} ${isSelf ? 'Nisi u braku' : `${target.username} nije u braku`}`)
        .setThumbnail('https://img.icons8.com/fluency/96/heart.png')
        .setDescription(
          isSelf
            ? `${FLOWERS.SAKURA} Slobodan/slobodna si!\n\n${DARK.CRESCENT} Koristi \`/prosidba @korisnik\` da zaprosiš nekoga.`
            : `${FLOWERS.SAKURA} **${target.username}** je trenutno slobodan/slobodna!`
        )
        .setFooter({ text: '🌙 Mrak™ Brak sistem' });
      return interaction.reply({ embeds: [embed] });
    }

    const marriedAt   = new Date(marriage.marriedAt);
    const diffMs      = Date.now() - marriage.marriedAt;
    const days        = Math.floor(diffMs / 86_400_000);
    const hours       = Math.floor((diffMs % 86_400_000) / 3_600_000);

    const embed = new EmbedBuilder()
      .setColor(COLORS.PRIMARY)
      .setTitle(`${FLOWERS.ROSE} Bračni Status ${FLOWERS.ROSE}`)
      .setThumbnail('https://img.icons8.com/fluency/96/wedding.png')
      .setImage('https://img.icons8.com/fluency/128/diamond-ring.png')
      .setDescription(
        `${DIVIDERS.FLOWERS}\n\n` +
        `${HEARTS.PURPLE} **${target.username}** je srećno oženjen/udata!\n\n` +
        `${DIVIDERS.FLOWERS}`
      )
      .addFields(
        { name: `${HEARTS.SPARKLE} Partner`,     value: `<@${marriage.partnerId}>`,              inline: true },
        { name: `${FLOWERS.ROSE} Vjenčani`,       value: `<@${target.id}>`,                      inline: true },
        { name: `${DARK.STARS} Datum vjenčanja`, value: `<t:${Math.floor(marriage.marriedAt/1000)}:D>`, inline: false },
        { name: `⏳ Trajanje braka`,              value: `**${days}** dana i **${hours}** sati`,  inline: false },
      )
      .setFooter({ text: '🌙 Mrak™ Brak sistem' })
      .setTimestamp();

    return interaction.reply({ embeds: [embed] });
  },
};

export default command;
