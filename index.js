require('dotenv').config();
const { Client, GatewayIntentBits, SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.once('ready', () => {
    console.log(`Bot online como ${client.user.tag}!`);
});

client.on('messageCreate', async message => {
    if (message.author.bot) return;
    
    console.log(`Mensagem recebida: ${message.content}`);
    
    if (message.content.startsWith('/limpar ')) {
        console.log('Comando /limpar detectado!');
        if (!message.member.permissions.has(PermissionFlagsBits.ManageMessages)) {
            return message.reply({
                content: '❌ Você não tem permissão para usar este comando!',
                ephemeral: true
            });
        }

        if (!message.channel.permissionsFor(message.guild.members.me).has(PermissionFlagsBits.ManageMessages)) {
            return message.reply({
                content: '❌ Eu não tenho permissão para gerenciar mensagens neste canal!',
                ephemeral: true
            });
        }

        const args = message.content.split(' ');
        const quantidade = parseInt(args[1]);

        if (isNaN(quantidade) || quantidade < 1 || quantidade > 1000) {
            return message.reply({
                content: '❌ A quantidade deve ser entre 1 e 1000 mensagens!\nExemplo: `/limpar 100`',
                ephemeral: true
            });
        }

        try {
            const loadingMsg = await message.reply({
                content: '🔄 Deletando mensagens...',
                ephemeral: true
            });

            const messagesToDelete = [message];
            let lastMessageId = message.id;

            while (messagesToDelete.length < quantidade) {
                const limit = Math.min(100, quantidade - messagesToDelete.length);
                const options = { 
                    limit,
                    before: lastMessageId
                };

                const messages = await message.channel.messages.fetch(options);
                
                if (messages.size === 0) break;

                const validMessages = Array.from(messages.values()).filter(msg => {
                    const msgAge = Date.now() - msg.createdTimestamp;
                    const maxAge = 14 * 24 * 60 * 60 * 1000; // 14 dias em ms
                    return msgAge <= maxAge;
                });

                if (validMessages.length === 0) break;

                messagesToDelete.push(...validMessages.slice(0, quantidade - messagesToDelete.length));
                lastMessageId = messages.last().id;
            }

            if (messagesToDelete.length > 0) {
                try {
                    if (messagesToDelete.length === 1) {
                        await messagesToDelete[0].delete();
                        console.log('1 mensagem deletada individualmente');
                    } else {
                        await message.channel.bulkDelete(messagesToDelete);
                        console.log(`${messagesToDelete.length} mensagens deletadas em lote`);
                    }
                } catch (error) {
                    console.error('Erro ao deletar mensagens:', error);
                    console.error('Detalhes do erro:', error.message);
                }
            }

            const embed = new EmbedBuilder()
                .setColor(0x00ff00)
                .setTitle('✅ Limpeza Concluída')
                .setDescription(`**${messagesToDelete.length}** mensagens foram deletadas com sucesso!`)
                .setTimestamp();

            await loadingMsg.edit({ embeds: [embed] });

            setTimeout(async () => {
                try {
                    await loadingMsg.delete();
                } catch (error) {
                    console.error('Erro ao deletar mensagem de confirmação:', error);
                }
            }, 5000);

        } catch (error) {
            console.error('Erro ao executar comando limpar:', error);
            await message.reply({
                content: '❌ Ocorreu um erro ao tentar deletar as mensagens. Tente novamente.',
                ephemeral: true
            });
        }
    }
});


const token = process.env.DISCORD_TOKEN || 'SEU_TOKEN_AQUI';

if (token === 'SEU_TOKEN_AQUI') {
    console.log('⚠️  Por favor, configure seu token do Discord no arquivo .env ou na variável de ambiente DISCORD_TOKEN');
    process.exit(1);
}

client.login(token);
