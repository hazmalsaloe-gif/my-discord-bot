require("dotenv").config();

const { REST, Routes, SlashCommandBuilder } = require("discord.js");

const commands = [
  new SlashCommandBuilder()
    .setName("ping")
    .setDescription("Check bot response"),

  new SlashCommandBuilder()
    .setName("lock")
    .setDescription("Lock the channel"),

  new SlashCommandBuilder()
    .setName("unlock")
    .setDescription("Unlock the channel"),

  new SlashCommandBuilder()
    .setName("clear")
    .setDescription("Delete messages")
    .addIntegerOption(option =>
      option
        .setName("amount")
        .setDescription("Number of messages")
        .setRequired(true)
    )
].map(command => command.toJSON());

const rest = new REST({ version: "10" })
  .setToken(process.env.DISCORD_BOT_TOKEN);

rest.put(
  Routes.applicationCommands("1405873681103847595"),
  { body: commands }
)
.then(() => console.log("Commands registered"))
.catch(console.error);
