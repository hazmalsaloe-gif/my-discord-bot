require("dotenv").config();

const {
  Client,
  GatewayIntentBits,
  Partials,
  PermissionsBitField,
  ChannelType,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  EmbedBuilder,
  Events
} = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ],
  partials: [Partials.Channel]
});

client.once(Events.ClientReady, () => {
  console.log(`${client.user.tag} is online!`);
});

client.on(Events.GuildMemberAdd, async member => {
  const channel = member.guild.systemChannel;
  if (!channel) return;

  const embed = new EmbedBuilder()
    .setColor("#2b2d31")
    .setTitle("👋 Welcome")
    .setDescription(
      `Welcome ${member} to **${member.guild.name}**!\n\nWe hope you enjoy your stay.`
    );

  channel.send({ embeds: [embed] });
});

client.on(Events.InteractionCreate, async interaction => {

  if (!interaction.isButton()) return;

  if (interaction.customId === "ticket") {

    const existing = interaction.guild.channels.cache.find(
      c =>
        c.name === `ticket-${interaction.user.id}`
    );

    if (existing) {
      return interaction.reply({
        content: "❌ لديك تذكرة مفتوحة بالفعل.",
        ephemeral: true
      });
    }

    const channel = await interaction.guild.channels.create({
      name: `ticket-${interaction.user.id}`,
      type: ChannelType.GuildText,
      permissionOverwrites: [
        {
          id: interaction.guild.id,
          deny: [PermissionsBitField.Flags.ViewChannel]
        },
        {
          id: interaction.user.id,
          allow: [
            PermissionsBitField.Flags.ViewChannel,
            PermissionsBitField.Flags.SendMessages
          ]
        }
      ]
    });

    const close = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId("close")
        .setLabel("🔒 Close Ticket")
        .setStyle(ButtonStyle.Danger)
    );

    await channel.send({
      content: `${interaction.user}`,
      embeds: [
        new EmbedBuilder()
          .setColor("Blue")
          .setTitle("🎫 Ticket")
          .setDescription("Support will be with you shortly.")
      ],
      components: [close]
    });

    interaction.reply({
      content: `✅ تم إنشاء التكت: ${channel}`,
      ephemeral: true
    });

  }

  if (interaction.customId === "close") {
    await interaction.reply({
      content: "🔒 سيتم حذف التذكرة خلال 5 ثوانٍ..."
    });

    setTimeout(() => {
      interaction.channel.delete().catch(() => {});
    }, 5000);
  }

});
client.login(process.env.DISCORD_BOT_TOKEN);
