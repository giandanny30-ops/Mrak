import { SlashCommandBuilder, ChatInputCommandInteraction, Client, EmbedBuilder } from 'discord.js';
import { BotCommand } from '../../types';
import { COLORS, SERVER_NAME, BOT_VERSION } from '../../config';
import { DARK, FLOWERS, NATURE, GEMS, WEAPONS, MAGIC, UI, COMBO, DIVIDERS, HEARTS } from '../../utils/emojis';

const command: BotCommand = {
  data: new SlashCommandBuilder()
    .setName('help')
    .setDescription('Prikazuje sve dostupne komande'),

  async execute(interaction: ChatInputCommandInteraction) {
    const embed = new EmbedBuilder()
      .setColor(COLORS.PRIMARY)
      .setTitle(`${COMBO.HELP_TITLE}  Mrak Bot — Komande`)
      .setDescription(
        [
          `${DIVIDERS.FLOWERS}`,
          ``,
          `${DARK.CRESCENT} Dobrodošao/la! Evo svega što mogu da uradim za **${SERVER_NAME}**`,
          ``,
          `${DIVIDERS.MOONS}`,
        ].join('\n')
      )
      .addFields(
        {
          name: `${WEAPONS.SHIELD} ╔═ Moderacija`,
          value: [
            `${WEAPONS.HAMMER} \`/ban\` — Banuje korisnika`,
            `${WEAPONS.DAGGER} \`/kick\` — Kickuje korisnika`,
            `${UI.CLOCK} \`/timeout\` — Mute korisniku`,
            `${MAGIC.SPARKLES} \`/untimeout\` — Uklanja mute`,
            `${DARK.CRESCENT} \`/warn\` — Upozorenje`,
            `${DARK.STAR} \`/warnings lista\` — Lista upozorenja`,
            `${NATURE.LEAF} \`/warnings clear\` — Briše upozorenja`,
            `${UI.SEARCH} \`/clear\` — Briše poruke`,
          ].join('\n'),
          inline: false,
        },
        {
          name: `${MAGIC.CRYSTAL_BALL} ╔═ Utility`,
          value: [
            `${GEMS.RING} \`/help\` — Ova poruka`,
            `${FLOWERS.SAKURA} \`/userinfo\` — Info o korisniku`,
            `${DARK.SPACE} \`/serverinfo\` — Info o serveru`,
            `${FLOWERS.HIBISCUS} \`/avatar\` — Avatar korisnika`,
          ].join('\n'),
          inline: true,
        },
        {
          name: `${UI.PARTY} ╔═ Fun`,
          value: [
            `${UI.CHART} \`/poll\` — Napravi anketu`,
            `${MAGIC.CRYSTAL_BALL} \`/8ball\` — Magična kugla`,
            `${MAGIC.SPARKLES} \`/coinflip\` — Baci novčić`,
          ].join('\n'),
          inline: true,
        },
        {
          name: `${GEMS.CROWN} ╔═ Admin Setup`,
          value: [
            `${FLOWERS.LOTUS} \`/setwelcome\` — Welcome kanal`,
            `${HEARTS.BROKEN} \`/setgoodbye\` — Goodbye kanal`,
            `${UI.BOOKMARK} \`/setlogs\` — Log kanal`,
          ].join('\n'),
          inline: false,
        },
        {
          name: `${DIVIDERS.GEMS}`,
          value: `${DARK.CRESCENT} Koristi slash komande (/) za sve akcije`,
          inline: false,
        }
      )
      .setFooter({
        text: `${DARK.MOON_FULL} ${SERVER_NAME} • ${BOT_VERSION} ${DARK.MOON_FULL}`,
      })
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};

export default command;
