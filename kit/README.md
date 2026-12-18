# Aplicativo individual da Livora

## Teste local

Use Node.js 24. Copie toda a pasta para um diretório privado. Defina ADMIN_PASSWORD com uma senha aleatória exclusiva de pelo menos 16 caracteres no ambiente do processo. Não escreva a senha em arquivos públicos. Rode node server.mjs e abra http://localhost:3000. O painel é acessado em Entrar com o usuário admin. Clientes podem se cadastrar na mesma página. O servidor usa SQLite e não exige npm install. Em testes locais mantenha online como false em config.json para operar sem cobrança.

## Publicação

Use uma única instância de Node 24 em um servidor com volume persistente e um proxy HTTPS. Aponte seu DNS para o servidor e configure PUBLIC_URL no formato https://app.seudominio.com sem barra final, PORT e DATA_DIR. O Dockerfile usa /data para o volume. Garanta que o usuário node possa gravar ali. Use uma pasta de dados diferente por aplicativo, nunca coloque a base no diretório público. Reinícios devem preservar o volume. Não use esse SQLite em uma função serverless com disco temporário. Faça backup consistente do SQLite e teste a restauração.

## Stripe

Para pagamentos, configure online como true, os preços em centavos e STRIPE_SECRET_KEY e STRIPE_WEBHOOK_SECRET no ambiente privado. Configure um endpoint HTTPS /stripe para checkout.session.completed e checkout.session.async_payment_succeeded. Comece com chaves de teste. A confirmação exige assinatura, valor, moeda e referência. O retorno do navegador não marca o pedido pago. Reembolsos, estornos, conciliação de duplicidades e expiração de sessões precisam de operador. Use a conta Stripe do estabelecimento e nunca compartilhe as chaves com outros clientes.

## Limites

Não use dados sensíveis na mensagem. Revise preços, horários, contatos, política de atendimento, regras fiscais, suporte, privacidade e exclusão de dados antes de atender clientes. O modelo de loja recebe pedidos de um produto por vez, sem controle de estoque ou envio. Agenda em blocos de uma hora de segunda a sábado. O código gerado não oferece recuperação de senha e exige operação de backups e proteção contra abuso no proxy.

## Publicação por domínio com Docker Compose
Em um servidor com Docker, DNS configurado e portas 80 e 443 disponíveis, defina DOMAIN com o domínio sem protocolo e ADMIN_PASSWORD no ambiente privado. Execute docker compose up -d --build nesta pasta. O Caddy atende o domínio e solicita HTTPS. Confira docker compose logs e visite a URL. Para atualizar, preserve o volume dados, mantenha o mesmo nome de projeto do Compose e rode novamente. Não remova os volumes. Caso o servidor já tenha outro proxy, integre o serviço app a ele em vez de ocupar as mesmas portas.
