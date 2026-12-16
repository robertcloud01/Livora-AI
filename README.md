# Livora AI
Estúdio privado de landing pages em português. Node.js 22 ou superior, sem dependências.
## Vercel
Importe robertcloud01/Livora-AI com preset Other, raiz do repositório. O vercel.json configura a compilação e as rotas. Defina STUDIO_PASSWORD com uma senha aleatória de pelo menos 16 caracteres ASCII. Usuário admin. O acesso fica bloqueado sem senha. Cadastre OPENAI_API_KEY para pesquisa e HF_API_KEY para imagens em Environment Variables, somente nos ambientes de confiança. Faça novo deploy após trocar variáveis. Não salve chaves no código. Não compartilhe a senha com clientes. A pesquisa envia briefing e anotações à OpenAI. Gerar a capa envia o prompt ao Higgsfield. Ambos podem cobrar. O HTML exportado é independente e não contém as chaves.
## Desenvolvimento
Execute npm run build e npm test. Para conferir a interface sem APIs pagas use npm run dev -- --port 3000 e abra http://127.0.0.1:3000. Para testar a integração da Vercel utilize vercel dev com variáveis privadas. Edite ui/ e server.js. O build gera worker/index.js. As alterações na main acionam o deploy depois da integração Git na Vercel.
## Fluxo
Preencha o briefing, gere o rascunho e abra Design para pesquisar o nicho. Confira as fontes antes de aplicar. Clique nos textos da prévia para editar. Configure seu link https ou mailto. Em Imagens importe a capa ou gere com saldo. Salve o JSON para preservar a imagem. Revise as quatro larguras, conteúdo, contraste, links e direitos de uso antes de entregar o HTML. Os testes automáticos de provedores usam respostas simuladas.
