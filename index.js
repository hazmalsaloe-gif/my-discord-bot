require("dotenv").config();

const {
  Client,
  GatewayIntentBits,
  Events,
  PermissionsBitField
} = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds
  ]
});

client.once(Events.ClientReady, () => {
  console.log(`${client.user.tag} is online!`);
});

client.on(Events.InteractionCreate, async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (!interaction.member.permissions.has(PermissionsBitField.Flags.Administrator)) {
    return interaction.reply({
      content: "❌ ليس لديك صلاحية.",
      ephemeral: true
    });
  }

  if (interaction.commandName === "lock") {
    await interaction.channel.permissionOverwrites.edit(
      interaction.guild.id,
      { SendMessages: false }
    );

    return interaction.reply("🔒 تم قفل الروم.");
  }

  if (interaction.commandName === "unlock") {
    await interaction.channel.permissionOverwrites.edit(
      interaction.guild.id,
      { SendMessages: true }
    );

    return interaction.reply("🔓 تم فتح الروم.");
  }

  if (interaction.commandName === "clear") {
    const amount = interaction.options.getInteger("amount");

    await interaction.channel.bulkDelete(amount);

    return interaction.reply({
      content: `🧹 تم حذف ${amount} رسالة.`,
      ephemeral: true
    });
  }
});

client.login(process.env.DISCORD_BOT_TOKEN);
