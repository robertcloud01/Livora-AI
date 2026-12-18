# Livora AI — contexto para o Codex local

Trabalhe em português do Brasil. A meta do Roberto é uma agência digital editável a partir de um briefing, com acabamento de estúdio, interações reais e entrega verificável. Repositório robertcloud01/Livora-AI, produção https://livora-ai-rho.vercel.app. A branch main dispara a Vercel. Preserve alterações locais e confira o diff antes de publicar. Nunca imprima credenciais.

## Direção artística

Estude https://booleansequence.niceunderground.xyz/ como referência de uma regra visual que o visitante consegue manipular, pausar e levar consigo. Referências complementares incluem Awwwards, Codrops, Godly, Land-book, SiteInspire, CSS Design Awards e React Bits. Registre somente fontes realmente abertas. Não replique obras, textos, marcas ou ativos. Pesquise o nicho, concorrentes, fotografia, cinema e design editorial. Quando possível avalie 12 fontes.

Entenda audiência, posicionamento, objeções e ação comercial. Compare cinco direções de composição, tipografia, cor, imagem, movimento e interação antes da implementação. Dê uma razão breve para a escolha. Se trocar apenas a foto e o nome servir para outro negócio, reveja o conceito. Crie navegação, ritmo, conteúdo, interação e rodapé adequados à marca. Evite degradê roxo padrão, três cartões genéricos, slogans vazios e métricas inventadas. Use fontes licenciadas com acentos, escala fluida, contraste, espaçamento, corte fotográfico específico por dispositivo, teclado e redução de movimento. Não force animação, áudio, scroll ou carregamento 3D em todas as páginas.

A página gerada e a demonstração usam o mesmo renderizador. Edite public/atelier.js, ui/direction.js, ui/signature.js, ui/instrument.js, ui/studio.js e os módulos de src. Não edite public/assets ou worker/index.js diretamente. Preserve prévia, exportação HTML, ZIP, backup e personalização. Evite executar JavaScript arbitrário produzido pela IA no domínio da Livora. Use parâmetros validados e iframe isolado. Mantenha licenças dos componentes.

## Escopo e lacunas

- NØISE deve funcionar como instrumento audiovisual com gesto, teclado, frequência, pausa, paleta e PNG. Expandir para mixagem e exportação sonora.
- VØLT deve evoluir de maquete geométrica para carroceria e interior GLB originais, iluminação, câmera, rodas, materiais, concessionárias e agendamento. Aether precisa de refração refinada, botânica e compra. Orbital precisa de simulação orbital. Monolith precisa de tecidos e dimensões.
- Maison Noir precisa de lookbook com coleções, tamanhos e carrinho. Terravox precisa de mapa georreferenciado, telemetria autorizada e safras reais. Hoje usa cálculos e áreas ilustrativas. Kōra precisa de planta navegável. Obsidian precisa de engrenagens animadas e desmontagem. Velvet precisa de personalização de esmaltes. Abyss precisa de narrativa subaquática. Forge precisa de programação de treino.
- Cada capa individual desta versão tem 1536 × 1024. Objetivos de origem quando houver ativos adequados incluem 3840 × 2160 para hero, 2400 × 3000 para editorial, 2048 quadrado para produtos e 1080 × 1920 para mobile. Não ampliar miniaturas para alegar resolução nativa. Gerar variantes responsivas.
- StarBorder e Threads de React Bits já estão no projeto. Avaliar Split Text, Blur Text, Scroll Velocity, Circular Gallery, Liquid Chrome, Fluid Glass e outros conforme interesse funcional. GSAP, ScrollTrigger, Motion e React Three Fiber têm usos específicos. Avaliar Lenis, Rive, Lottie e shaders quando agregarem valor.
- Pesquisa via OpenAI e imagem Higgsfield dependem de credenciais no servidor e permissão para custo. Geração local depende de LanguageModel. Falta planejamento multimodal independente de coleções e revisão automática com interpretação das capturas. Não publique promessas de aprovação pelo Awwwards.
- O Supabase da Livora guarda contas e projetos. O ZIP usa Node 24 e SQLite separado, com três fluxos de negócio. A prévia é descartável. Faltam publicação gerenciada por cliente, recuperação de senha no kit e geração livre de backends. Não faça migrações de produção, cobranças nem use dados reais em testes sem autorização. A alteração privilegiada de banco discutida antes foi bloqueada. Não ativar APP_RUNTIME_SECRET por engano.

## Verificação

Node 24. Execute npm ci, npm run build e npm test. Para capturas instale Playwright localmente com npm install --no-save --package-lock=false playwright e rode npx playwright install chromium. Rode node scripts/visual-qa.cjs. CHROME_PATH permite escolher o Chrome local. QA_DIR seleciona a pasta de capturas. Verifique a galeria, o editor e os arquivos baixados, inclusive em 320, 375, 390, 430, 768, 1024, 1280, 1440, 1920 e 2560 quando possível. Inspecione fontes, contraste, foco, rede, links, fluxo de navegação, formulários, botões, autenticação e isolamento de contas. Compare screenshots e estrutura para evitar repetição. Corrija e repita. Dados, cobrança e e-mails devem ser simulados nos testes.

Meta interna 92/100 baseada em evidências. Originalidade 20, direção de arte 15, fotografia 15, tipografia 10, movimento 10, experiência 10, função 10, responsividade 5, desempenho e acessibilidade 5. Bloqueie falhas críticas independentemente da nota. Diferencie implementado, testado, simulado, dependente de credenciais e pendente. Não invente notas ou certificações.
