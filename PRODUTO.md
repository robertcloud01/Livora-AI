# Livora · Auditoria de produto e estratégia comercial
16 de dezembro de 2026 · Análise do código, testes em produção e hipóteses para validação.

## 1. Qual é a oferta?
Há dois compradores diferentes. Um estúdio de unhas pode precisar de uma página com agenda e WhatsApp e preferir delegar o trabalho. Um freelancer quer produzir dez variações, gerenciar revisões e entregar arquivos. Misturar esses públicos na mesma oferta dificulta explicar o que está incluído. A página atual atende o segundo cenário com autosserviço gratuito. Para obter receita mais cedo, recomendo testar em paralelo um serviço assistido, com uma página comercial própria e uma fila de pedidos.

**Hipótese de entrada**. Pequenos negócios que já recebem pedidos por mensagem conseguem explicar o que vender e têm um destino de contato. O primeiro objetivo é gerar uma conversa qualificada. Uma loja com estoque, pagamentos, logística e devoluções exige outro produto. Não incluir esses itens no pacote inicial.

**Escopo piloto sugerido**. Uma página de até sete seções principais, um seletor opcional, uma ação de contato, conteúdo aprovado, uma rodada de ajustes e HTML. Prazo de um dia útil para a primeira prévia contado após receber marca, textos mínimos, imagens autorizadas e contato. Confirmar prazo e escopo por escrito antes de cobrar. Separar publicação em domínio, manutenção e revisão adicional. Cronometrar dez pedidos antes de divulgar um prazo garantido.

## 2. O caminho do cliente
| Etapa | Situação observada | Perda possível | Próxima ação e critério |
|---|---|---|---|
| Descoberta | Página pública com campo de briefing | Visitante sem ideia do que escrever | Medir sugestões usadas e cliques para criar |
| Confiança | Três conceitos navegáveis | Confundir demonstração com cliente atendido | Manter identificação de conceito e obter permissão antes de postar um caso real |
| Avaliação | Prévia antes da conta | A prévia tem composição diferente da página editável | Usar o mesmo renderizador, comparar capturas em quatro telas |
| Cadastro | Nome de usuário e senha | Uma senha perdida deixa o cliente sem acesso | Configurar e-mail verificado, recuperação, revogação e suporte |
| Ativação | Briefing gera rascunho por segmento | Nichos não previstos recebem conteúdo genérico | Perguntar objetivo e público, mostrar duas estruturas visuais diferentes |
| Edição | Cores, textos, seções, seletor, capa | Alteração se perde ao encerrar sessão | Rascunho automático, indicador de diferenças e renovação de sessão |
| Retorno | Painel lista até 100 projetos | Sem histórico ou miniaturas | Busca, paginação, duplicação e restauração de versão |
| Aprovação | Cliente recebe HTML por fora | Comentários soltos em mensagens | Prévia somente leitura com expiração e comentários por seção |
| Receita | Plano gratuito | Sem compra, orçamento registrado ou cobrança | Primeiro captar pedido assistido, depois testar checkout em sandbox |
| Entrega | HTML independente | Cliente não sabe configurar domínio | Publicação, HTTPS, teste de contato e retorno à versão anterior |
| Retenção | Projetos podem ser reabertos | Pouco motivo para voltar | Atualização sazonal, relatório de leads e manutenção opcional |

## 3. Três exemplos e seus limites
**Terra, arquitetura.** A pessoa escolhe uma escala de imóvel. Cada opção descreve um programa de ambientes. Em uma venda real, incluir cidade, terreno, prazo e responsável pelo atendimento. A demonstração não fornece orçamento técnico. Medir quantos visitantes selecionam uma opção e passam ao contato.

**Mira, beleza.** A seleção de textura permite explorar uma coleção. Em uma operação comercial, conectar catálogo, estoque, variações, carrinho e checkout. Testar produto esgotado, frete não atendido e pagamento recusado. O exemplo atual não realiza compra.

**Pace, corrida.** A distância escolhida revela dia e local de encontro. Um clube precisará de calendário, limite de vagas, lista de espera e confirmação. Testar o caso de duas pessoas tentando ocupar a última vaga. O modelo atual não reserva horários.

## 4. Referências e decisões de produto
| Referência consultada | O que estudar | Decisão para Livora |
|---|---|---|
| [Framer, staging e versões](https://www.framer.com/help/articles/staging-and-versions/) | Histórico e promoção entre ambientes | Separar o que o cliente está revisando do que está no ar |
| [Webflow, papéis do cliente](https://help.webflow.com/hc/en-us/articles/48418767041427-Manage-client-seats) | Permissões por papel | Cliente comenta, editor modifica, proprietário publica |
| [Land-book](https://land-book.com/design/website/landing-page) | Filtros de estilo, setor e tipografia | Pesquisar combinações específicas em vez de coletar páginas indiscriminadamente |
| [Lovable](https://docs.lovable.dev/tips-tricks/chatgpt-app) | Continuidade entre pedido e edição | Preservar briefing, decisões e restrições durante as revisões |

A direção de arte deveria registrar fonte, data, padrão observado, proposta e justificativa. Exemplo hipotético para uma marca de cosméticos: aproximar o produto, usar espaço negativo e permitir comparar texturas. Criar fotografia própria, tipografia licenciada e texto original. Não importar logo, identidade, código ou depoimentos de terceiros. A pesquisa atual fica no administrador, depende de chave e trabalha com descrições de resultados. Não executa comparação visual de capturas da internet inteira.

## 5. Quanto custa uma entrega?
Simulação interna em reais, sem vendas observadas. Margem abaixo significa contribuição após os custos indicados, antes de tributos, despesas fixas, cancelamentos e aquisição.

| Cenário | Receita | Horas a R$ 60 | IA e imagens | Taxas hipotéticas de 5% | Contribuição |
|---|---:|---:|---:|---:|---:|
| Piloto simples | 690 | 4 h = 240 | 35 | 34,50 | 380,50 |
| Mesmo valor com retrabalho | 690 | 9 h = 540 | 75 | 34,50 | 40,50 |
| Assistido com revisão | 1.490 | 7 h = 420 | 90 | 74,50 | 905,50 |

No piloto simples, gastar cinco horas a mais e outros R$ 40 em imagens consome R$ 340. Antes de baixar preço, delimitar revisões, registrar tempo real e cobrar por mudanças de escopo. Não usar o número de avaliações de um concorrente para estimar faturamento comprovado.

## 6. Produção em um dia
| Bloco sugerido | Trabalho | Critério de saída |
|---|---|---|
| 09h–10h | Validar briefing, escopo e arquivos | Contato testável, marca autorizada, objetivo acordado |
| 10h–11h | Pesquisar três referências pertinentes | Ideias descritas com origem e diferenças |
| 11h–12h | Compor capa e hierarquia | Proposta compreensível no celular |
| 13h–15h | Montar textos, imagens e interações | Todas as seções e estados necessários |
| 15h–16h | Revisar responsividade, teclado e links | Nenhum defeito crítico conhecido |
| 16h–17h | Enviar prévia, registrar versão e pendências | Aprovação registrada ou rodada de revisão aberta |

Esse roteiro é uma meta operacional. Tempo de resposta do cliente, DNS e integrações externas podem alterar a entrega. A prévia não equivale à publicação final.

## 7. Segurança, confiabilidade e privacidade
- Testes realizados em produção: cadastro descartável, entrada a partir do modelo Terra, edição da marca, salvamento, logout, novo login e reabertura. O banco confirmou ausência de leitura anônima e nenhuma linha visível com uma identidade diferente na consulta testada. A conta e o projeto de teste foram removidos.
- O cookie de sessão expira. A aplicação ainda não renova o token nem recupera senha. Exigir nova autenticação para ações sensíveis e adicionar recuperação verificada antes de aceitar trabalhos críticos.
- O limitador de tentativas atual é local a uma instância. Antes de campanha pública, aplicar limite persistente por usuário e origem, proteção contra cadastro automatizado, cotas por projeto e alertas de consumo.
- O botão Salvar envia imagem embutida de até aproximadamente 2 MB. Migrar mídia para armazenamento privado com cotas, limpeza de órfãos e URLs temporárias. Implementar restauração antes de permitir exclusão em massa.
- O editor permite exportação de HTML. Validar esquemas no servidor, formatos de imagem, cores, URLs e limites. Adicionar testes com conteúdo malformado e com múltiplas abas editando o mesmo projeto.
- Publicar termos revisados, política de privacidade completa, canal de exclusão de conta, retenção e identificação do responsável. O resumo atual da interface é insuficiente para uma revisão formal.
- Pesquisa paga e geração remota ficam sob administração. Não distribuir senha interna. Para liberar a clientes, controlar consumo por conta, guardar eventos de cobrança e impedir duplicidade em falhas de rede.
- Executar testes em navegador real e aparelhos físicos. A verificação de largura atual não detecta todos os casos de baixo contraste, falhas de foco, links inválidos, imagens ausentes ou divergência visual.

## 8. Métricas e priorização
Medir visitantes que iniciam briefing, cadastros concluídos, primeiro salvamento, reabertura em sete dias, exportação, pedido de ajuda, orçamento enviado e venda. Registrar identificadores pseudônimos e duração de etapas. Não gravar senhas, dados pessoais dos briefings ou imagens em telemetria. Nenhum desses indicadores foi medido em clientes nesta versão.

1. **Antes de divulgação ampla.** Recuperação de acesso, limites persistentes, telemetria mínima, suporte e prevenção de perda de edição. Critério: concluir o fluxo em celular e desktop, expirar uma sessão e recuperar o trabalho.
2. **Primeiros pilotos assistidos.** Formulário de orçamento com consentimento, fila de pedidos e prévia compartilhável. Critério: acompanhar uma solicitação do primeiro contato até a aprovação sem depender de capturas de tela.
3. **Cobrança.** Escolher provedor, testar pagamento aprovado, recusado, duplicado, estorno e cancelamento. Confirmar pelo servidor e reconciliar os valores antes de liberar recursos pagos.
4. **IA e edição avançada.** Gerar estruturas distintas, revisar seções por conversa, comparar versões e limitar custo. Critério: revisar dez briefings diversos sem inventar dados de clientes.
5. **Publicação por cliente.** Isolar domínios, proteger ambientes de prévia, implementar retorno de versão e monitoramento. A publicação automática atualiza a própria Livora. Sites exportados permanecem independentes.

A decisão de investir em anúncios deve considerar custo de aquisição, conversão em venda, custo de entrega e taxa de retorno. A evidência mais útil agora é observar pessoas reais tentando concluir uma página sem ajuda e registrar onde travam.
