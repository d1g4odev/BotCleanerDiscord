# CleanerMeister - Bot Discord

CleanerMeister é um bot simples e funcional para limpar mensagens do seu servidor Discord.

## Funcionalidades

- **Comando `/limpar`**: Deleta mensagens em massa do canal
- **Limite de 1-1000 mensagens**: Proteção contra uso excessivo
- **Resposta privada**: Apenas quem usou o comando vê o resultado
- **Permissões**: Apenas usuários com permissão "Gerenciar Mensagens" podem usar
- **Validação**: Verifica permissões do bot e usuário

## Instalação

1. **Instalar dependências:**
   ```bash
   npm install
   ```

2. **Configurar token:**
   - Copie o arquivo `config.env.example` para `.env`
   - Substitua `seu_token_do_bot_aqui` pelo token do seu bot Discord
   - Ou configure a variável de ambiente `DISCORD_TOKEN`

3. **Executar o bot:**
   ```bash
   npm start
   ```

## Como usar

1. No Discord, digite: `/limpar quantidade:1000`
2. O bot irá deletar as mensagens especificadas
3. Você receberá uma confirmação privada com o número de mensagens deletadas

## Permissões necessárias

- **Usuário**: Deve ter a permissão "Gerenciar Mensagens"
- **Bot**: Deve ter as permissões:
  - Enviar Mensagens
  - Gerenciar Mensagens
  - Usar Comandos Slash
  - Ler Histórico de Mensagens

## Limitações

- Máximo de 1000 mensagens por comando
- Mensagens mais antigas que 14 dias podem não ser deletadas (limitação do Discord)
- O bot processa em lotes de 100 mensagens para evitar rate limits

## Configuração do Bot no Discord

1. Acesse [Discord Developer Portal](https://discord.com/developers/applications)
2. Crie uma nova aplicação
3. Vá em "Bot" e crie um bot
4. Copie o token
5. Convide o bot para seu servidor com as permissões necessárias
