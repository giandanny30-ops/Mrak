import {
  Interaction, Client, Collection, ButtonInteraction,
  EmbedBuilder, Events,
} from 'discord.js';
import { BotCommand, BotEvent } from '../types';
import { COLORS, SERVER_NAME, BOT_VERSION } from '../config';
import { errorEmbed } from '../utils/embed';
import { FLOWERS, DARK, UI, DIVIDERS, HEARTS, NATURE, GEMS } from '../utils/emojis';
import {
  getProposal, deleteProposal, setMarriage, getMarriage, deleteMarriage,
} from '../utils/storage';

const event: BotEvent = {
  name: Events.InteractionCreate,
  async execute(interaction: Interaction, client: Client) {
    if (interaction.isChatInputCommand()) {
      const commands = (client as any).commands as Collection<string, BotCommand>;
      const command  = commands.get(interaction.commandName);
      if (!command) {
        await interaction.reply({
          embeds: [errorEmbed(`Komanda \`/${interaction.commandName}\` nije pronađena.`)],
          ephemeral: true,
        });
        return;
      }
      try {
        await command.execute(interaction, client);
      } catch (error) {
        console.error(`Greška u komandi /${interaction.commandName}:`, error);
        const errEmbed = errorEmbed('Došlo je do greške pri izvršavanju komande. Pokušaj ponovo.');
        if (interaction.replied || interaction.deferred) {
          await interaction.followUp({ embeds: [errEmbed], ephemeral: true });
        } else {
          await interaction.reply({ embeds: [errEmbed], ephemeral: true });
        }
      }
      return;
    }

    if (interaction.isButton()) {
      await handleButton(interaction as ButtonInteraction);
    }
  },
};

async function handleButton(interaction: ButtonInteraction): Promise<void> {
  const { customId, user } = interaction;

  // ─── Welcome buttons ────────────────────────────
  if (customId.startsWith('welcome_greet_')) {
    const userId = customId.split('_')[2];
    const embed  = new EmbedBuilder()
      .setColor(COLORS.PRIMARY)
      .setTitle(`${FLOWERS.SAKURA} Dobrodošlica poslana!`)
      .setThumbnail('https://img.icons8.com/fluency/96/love-letter.png')
      .setDescription(
        `${DIVIDERS.FLOWERS}\n\n` +
        `${HEARTS.PURPLE} **${user.username}** je poslao/la dobrodošlicu <@${userId}> na **${SERVER_NAME}**!\n` +
        `${NATURE.LEAF} Lijepo što si tu, druže! ${DARK.CRESCENT}\n\n` +
        `${DIVIDERS.MOONS}`
      )
      .setFooter({ text: `${DARK.MOON_FULL} ${SERVER_NAME} • ${BOT_VERSION}` })
      .setTimestamp();
    await interaction.reply({ embeds: [embed] });
    return;
  }

  if (customId === 'welcome_music') {
    const embed = new EmbedBuilder()
      .setColor(COLORS.PRIMARY)
      .setTitle(`${UI.MUSIC} Music Info`)
      .setThumbnail('https://img.icons8.com/fluency/96/musical-notes.png')
      .setDescription(
        `${DIVIDERS.SPARKLE}\n\n` +
        `${UI.MUSIC} Koristi music komande u music kanalima!\n\n` +
        `${DIVIDERS.ELEGANT}`
      )
      .setFooter({ text: `${DARK.CRESCENT} ${SERVER_NAME} • ${BOT_VERSION}` })
      .setTimestamp();
    await interaction.reply({ embeds: [embed], ephemeral: true });
    return;
  }

  if (customId === 'welcome_rules') {
    const embed = new EmbedBuilder()
      .setColor(COLORS.INFO)
      .setTitle(`${FLOWERS.LOTUS} Pravila servera`)
      .setThumbnail('https://img.icons8.com/fluency/96/rules.png')
      .setDescription(
        `${DIVIDERS.FLOWERS}\n\n` +
        `${FLOWERS.SAKURA} **Budi ljubazan/a prema svima**\n` +
        `${NATURE.LEAF} **Ne spamuj** kanale\n` +
        `${DARK.CRESCENT} **Poštuj** moderatore i ostale članove\n` +
        `${HEARTS.PURPLE} **Uži** i budi pozitivan/a!\n\n` +
        `${DIVIDERS.MOONS}`
      )
      .setFooter({ text: `${DARK.MOON_FULL} ${SERVER_NAME} • ${BOT_VERSION}` })
      .setTimestamp();
    await interaction.reply({ embeds: [embed], ephemeral: true });
    return;
  }

  // ─── Prosidba buttons ────────────────────────────
  if (customId.startsWith('prosidba_prihvati_')) {
    const parts      = customId.split('_');
    const proposerId = parts[2];
    const targetId   = parts[3];

    // Samo target može prihvatiti
    if (user.id !== targetId) {
      await interaction.reply({
        embeds: [new EmbedBuilder()
          .setColor(COLORS.ERROR)
          .setTitle(`${HEARTS.BROKEN} Nije tvoj prijedlog`)
          .setDescription('Samo osoba kojoj je prijedlog upućen može ga prihvatiti!')],
        ephemeral: true,
      });
      return;
    }

    const proposal = getProposal(targetId);
    if (!proposal || proposal.fromId !== proposerId) {
      await interaction.reply({
        embeds: [new EmbedBuilder()
          .setColor(COLORS.ERROR)
          .setTitle(`${HEARTS.BROKEN} Prijedlog istekao`)
          .setDescription('Ovaj prijedlog braka više nije aktivan.')],
        ephemeral: true,
      });
      return;
    }

    deleteProposal(targetId);
    const now = Date.now();
    setMarriage(proposerId, { partnerId: targetId,   partnerTag: proposal.toTag,   marriedAt: now });
    setMarriage(targetId,   { partnerId: proposerId, partnerTag: proposal.fromTag, marriedAt: now });

    const embed = new EmbedBuilder()
      .setColor(COLORS.SUCCESS)
      .setTitle(`${FLOWERS.ROSE} 💍 Vjenčanje! ${FLOWERS.ROSE}`)
      .setThumbnail('https://img.icons8.com/fluency/96/wedding.png')
      .setImage('https://img.icons8.com/fluency/128/diamond-ring.png')
      .setDescription(
        `${DIVIDERS.FLOWERS}\n\n` +
        `${HEARTS.PURPLE} **<@${proposerId}>** i **<@${targetId}>** su se **vjenčali!** 🎊\n\n` +
        `${FLOWERS.SAKURA} Čestitamo mladencima!\n` +
        `${DARK.STARS} Neka vam je dugo i sretno! ✨\n\n` +
        `${DIVIDERS.FLOWERS}`
      )
      .addFields(
        { name: `${HEARTS.SPARKLE} Partner 1`, value: `<@${proposerId}>`, inline: true },
        { name: `${FLOWERS.ROSE} Partner 2`,   value: `<@${targetId}>`,   inline: true },
        { name: `⏰ Datum`,                     value: `<t:${Math.floor(now/1000)}:D>`, inline: false },
      )
      .setFooter({ text: '🌙 Mrak™ Brak sistem • /brak za detalje • /raskid za razvod' })
      .setTimestamp();

    await interaction.update({ embeds: [embed], components: [] });
    return;
  }

  if (customId.startsWith('prosidba_odbij_')) {
    const parts      = customId.split('_');
    const proposerId = parts[2];
    const targetId   = parts[3];

    if (user.id !== targetId) {
      await interaction.reply({
        embeds: [new EmbedBuilder()
          .setColor(COLORS.ERROR).setDescription('Samo osoba kojoj je prijedlog upućen može ga odbiti!')],
        ephemeral: true,
      });
      return;
    }

    deleteProposal(targetId);

    const embed = new EmbedBuilder()
      .setColor(COLORS.ERROR)
      .setTitle(`${HEARTS.BROKEN} Prijedlog odbijen`)
      .setThumbnail('https://img.icons8.com/fluency/96/broken-heart.png')
      .setDescription(
        `${DIVIDERS.STARS}\n\n` +
        `${HEARTS.BROKEN} **<@${targetId}>** je odbio/la prijedlog braka od **<@${proposerId}>**.\n\n` +
        `${DARK.CRESCENT} Srce je puno suza... 💔\n\n` +
        `${DIVIDERS.DARK}`
      )
      .setFooter({ text: '🌙 Mrak™ Brak sistem' })
      .setTimestamp();

    await interaction.update({ embeds: [embed], components: [] });
    return;
  }

  // ─── Raskid buttons ──────────────────────────────
  if (customId.startsWith('raskid_potvrdi_')) {
    const userId   = customId.split('_')[2];
    if (user.id !== userId) {
      await interaction.reply({
        embeds: [new EmbedBuilder()
          .setColor(COLORS.ERROR).setDescription('Samo ti možeš potvrditi raskid!')],
        ephemeral: true,
      });
      return;
    }

    const marriage = getMarriage(userId);
    if (!marriage) {
      await interaction.update({
        embeds: [new EmbedBuilder()
          .setColor(COLORS.ERROR)
          .setTitle(`${HEARTS.BROKEN} Nisi u braku`)
          .setDescription('Nema braka koji treba raskinuti.')],
        components: [],
      });
      return;
    }

    const partnerId = marriage.partnerId;
    deleteMarriage(userId);
    deleteMarriage(partnerId);

    const embed = new EmbedBuilder()
      .setColor(COLORS.ERROR)
      .setTitle(`${HEARTS.BROKEN} Brak je raskinut`)
      .setThumbnail('https://img.icons8.com/fluency/96/broken-heart.png')
      .setImage('https://img.icons8.com/fluency/128/broken-heart.png')
      .setDescription(
        `${DIVIDERS.STARS}\n\n` +
        `${HEARTS.BROKEN} **<@${userId}>** i **<@${partnerId}>** su se **razveli**.\n\n` +
        `${DARK.CRESCENT} Sve ima kraj, čak i ljubav... 💔\n\n` +
        `${DIVIDERS.DARK}`
      )
      .addFields(
        { name: `${HEARTS.BROKEN} Razvedeni`, value: `<@${userId}> & <@${partnerId}>`, inline: false },
        { name: `⏰ Datum razvoda`,            value: `<t:${Math.floor(Date.now()/1000)}:D>`, inline: false },
      )
      .setFooter({ text: '🌙 Mrak™ Brak sistem' })
      .setTimestamp();

    await interaction.update({ embeds: [embed], components: [] });
    return;
  }

  if (customId.startsWith('raskid_otkazi_')) {
    const userId = customId.split('_')[2];
    if (user.id !== userId) return;
    const embed = new EmbedBuilder()
      .setColor(COLORS.SUCCESS)
      .setTitle(`${HEARTS.PURPLE} Raskid otkazan`)
      .setThumbnail('https://img.icons8.com/fluency/96/heart.png')
      .setDescription(`${FLOWERS.SAKURA} Ostajete zajedno! Ljubav pobjeđuje! ${HEARTS.PURPLE}`)
      .setFooter({ text: '🌙 Mrak™ Brak sistem' });
    await interaction.update({ embeds: [embed], components: [] });
    return;
  }
}

export default event;
