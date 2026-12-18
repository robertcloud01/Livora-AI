# Livora AI

[Produção](https://livora-ai-rho.vercel.app/) · [Análise de produto e plano comercial](PRODUTO.md)

A página pública em public/ encaminha briefings e modelos ao editor autenticado em /editor. O painel fica em /?painel=1. O estúdio interno em /admin tem autenticação separada. Não distribua a senha administrativa.

## Operação
Node 22, sem dependências npm. Execute npm run build e npm test. Para uma prévia isolada do editor sem APIs use npm run dev -- --port 3000 e abra /admin. Para testar as rotas reais use um ambiente de homologação da Vercel e Supabase separado. A main publica em produção. O build combina public/modules.js, ui/ e server.js em worker/index.js. A Vercel entrega arquivos públicos e encaminha as rotas de API para api/studio.js. Mantenha framework null para evitar que server.js seja detectado como ponto de entrada.

## Identidade
O cadastro por usuário e senha cria um identificador técnico em users.livora.invalid. Não envie mensagens para esses endereços. A função livora-signup exige o segredo REGISTRATION_KEY enviado apenas pelo servidor da Vercel. Para instalar em outro ambiente, crie uma chave aleatória de 32 bytes, guarde o valor hexadecimal na Vercel e atualize a comparação do SHA-256 do texto hexadecimal em supabase/signup.ts. Publique a função com esse arquivo como index.ts e autenticação própria. Aplique supabase/schema.sql apenas em banco novo. Substitua a URL e a chave publicável em api/studio.js. Nunca inclua a chave administrativa do Supabase no cliente.

## Variáveis
STUDIO_PASSWORD protege /admin. REGISTRATION_KEY habilita cadastro. OPENAI_API_KEY e HF_API_KEY são opcionais e ficam no servidor. A pesquisa envia briefing e anotações para a OpenAI. A capa envia o prompt ao Higgsfield. Essas operações podem cobrar. Faça outro deploy ao trocar os valores.

## Aplicativos independentes

Em Projeto, use Configurar aplicativo para escolher agenda, loja de um produto por pedido ou solicitações de orçamento. O briefing sugere serviços, equipe e preços. Interpretar regras usa o modelo do navegador quando disponível. Revise os campos e use Verificar e corrigir para normalizar horários, quantidades e equipe. O verificador não detecta todos os erros de negócio.

Testar aplicativo abre uma sessão descartável com perfis simulados de cliente e gestão. O botão Baixar aplicativo .zip entrega um servidor Node 24 com SQLite e um site isolado. Siga o README do ZIP para publicar e configurar pagamentos opcionais. A exportação HTML é apenas a página. O backend é um modelo configurável, com autenticação própria, sem acesso ao banco da Livora. A Vercel hospeda o editor. O aplicativo precisa de armazenamento persistente separado.

Execute npm ci, npm run build e npm test em Node 24. Os testes cobrem a interface via jsdom, o conteúdo do ZIP e o servidor com banco temporário e eventos Stripe assinados de teste.
