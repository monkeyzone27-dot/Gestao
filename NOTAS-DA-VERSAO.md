# Notas da versão: estoque por marca e ranking, 29/12/2026

## Antes de publicar

1. No app, abra Ajustes e toque em Salvar backup. Confira se o arquivo foi guardado.
2. Se a versão "iPhone" já está publicada, substitua só estes quatro arquivos no mesmo endereço: `core.js`, `ui.js`, `style.css` e `sw.js`. Os outros arquivos alterados são testes e documentação.
3. Abra o app com internet. No Início aparece "Nova versão disponível": toque em Atualizar agora. Se não aparecer, feche o app por completo e abra de novo.

Nunca envie backups nem a lista de clientes para o GitHub, sobretudo com o repositório público.

## O que mudou

- **Estoque em níveis:** a aba abre só com as marcas; a marca abre os modelos; o modelo abre os sabores. O gesto de voltar sobe um nível e devolve o ponto da lista. A busca e os filtros mostram os sabores direto. O resumo ficou abaixo da lista.
- **Adicionar, renomear e apagar** marca, modelo e sabor, cada um na própria tela. "Salvar e adicionar outro" lança vários sabores seguidos.
- **Apagar não quebra o histórico:** sabor já vendido vai para Arquivados; vendas, clientes e caixa não mudam. Antes de apagar marca ou modelo, uma cópia automática é guardada.
- **Ranking de clientes** por valor, unidades ou compras, em ciclos de 30 dias que zeram sozinhos. O ciclo anterior continua à vista.
- **Voltar com uma ficha aberta** fecha a ficha e pergunta antes de descartar o que foi digitado.

## Fluidez

O que travava: a cada gravação o app conferia o banco inteiro cinco vezes, lia o armazenamento quatro vezes, recriava centenas de formatadores de data e valor e desenhava a tela duas vezes. A barra inferior também desfocava o fundo durante a rolagem.

Tempo em que a tela fica presa, com os cadastros da loja, vendas simuladas e processador limitado a 1/4 (Chromium, não iPhone):

| Toque | 300 vendas | 3.000 vendas |
|---|---|---|
| Confirmar venda | 219 → 43 ms | 631 → 141 ms |
| Ajustar estoque | 177 → 31 ms | 580 → 103 ms |

A cópia automática diária agora espera 15 segundos sem gravações, ou a saída do app, para não disputar com o toque seguinte.

## Compatibilidade verificada

- `core.js` mudou. Mais de 4.000 operações aleatórias foram executadas na versão anterior e nesta, com resultado idêntico, inclusive nas recusas, fora as duas diferenças abaixo.
- Backups antigos abrem nesta versão e os desta abrem na anterior. Os campos novos são opcionais: `ranking`, `catalog.hiddenBrands` e `archived` em modelos. A primeira venda registrada grava `ranking`. Na versão anterior, uma marca apagada que tenha histórico volta a aparecer.
- Cadastrar um sabor que está em Arquivados agora o reativa; antes, o cadastro era recusado.

## Testes

- Novo: `estoque-ranking-test.cjs` (12 testes de regras). `browser-iphone.cjs` ganhou 5.
- Os testes que contavam com a lista de estoque aberta de uma vez foram adaptados aos níveis.

---

# Versão anterior: iPhone, 29/12/2026

## Antes de publicar

1. Na versão atual, abra Ajustes e baixe o backup. No app instalado no iPhone o arquivo abre em uma prévia: toque em Compartilhar e em Salvar em Arquivos. Confira se ele está lá.
2. Substitua **todos** os arquivos do site, no mesmo endereço. Há um arquivo novo, `vault.js`; sem ele as cópias automáticas não funcionam e o uso sem internet não é instalado.
3. No iPhone, feche o app por completo e abra de novo. Se ainda aparecer o layout antigo, repita uma vez. Da próxima atualização em diante haverá um botão "Atualizar agora".

Não limpe os dados do site e não mude o endereço: os registros ficam presos a ele.

## Defeitos corrigidos

Todos foram reproduzidos em navegador na versão anterior e verificados de novo nesta.

| Defeito | Agora |
|---|---|
| Tocar em "Buscar" no teclado, na tela de venda, registrava a venda sem confirmação | A tecla só fecha o teclado; a venda depende do botão Confirmar |
| O pedido em andamento sumia quando o iPhone descartava o app ao trocar para o banco ou o WhatsApp | O pedido fica guardado por 24 horas e o Início oferece Continuar |
| O gesto de voltar descartava o pedido sem perguntar | O pedido é guardado |
| "x10 menta" não encontrava AURORA X10 MENTA GELADA | As palavras são buscadas em qualquer ordem |
| Telefone digitado só com números não encontrava o cliente | Encontra com ou sem formatação |
| Fechar um cadastro preenchido descartava tudo sem perguntar | Pergunta antes |
| Memória cheia mostrava uma mensagem técnica em inglês | Mensagem em português; nada é alterado e o pedido continua na tela |
| No app instalado, o conteúdo rolava por baixo do relógio | Há uma faixa atrás do relógio e da bateria |
| Botões ficavam "acesos" depois do toque | Realce só com mouse |
| O ícone de ajustes podia virar emoji | Desenho próprio |
| Valores a partir de R$ 100.000,00 quebravam no meio do número | A letra se ajusta ao tamanho do valor |
| "Hoje" ficava no dia anterior se o app dormisse aberto | A data é conferida ao voltar |

## Uso no iPhone

- **Vender:** mais vendidos primeiro, filtro por marca com um toque, quantidade no próprio produto, total e Confirmar sempre visíveis. Com o teclado aberto, esse rodapé recolhe.
- **Teclado certo por campo:** números com vírgula para valores (tocar seleciona tudo), maiúsculas para produtos, sem autocorreção em nomes e marcas.
- **Caixa:** visão por dia, setas para mudar o período e total por forma de pagamento.
- **Cliente:** WhatsApp e ligação direto da ficha.
- **Comprovante:** envio pelo menu Compartilhar, sem custo nem lucro.
- **Estoque:** entrada e saída na própria linha, motivos prontos e saldo previsto. Tocar no produto abre os detalhes; + Marca e + Modelo ficam no fim da lista.
- **Listas longas:** 30 itens por vez, separados por dia. Com 3.000 vendas e processador limitado a 1/4, abrir o histórico caiu de 1.966 ms para 99 ms no computador de teste.

## Aparência

Mantidos: logo, ícones, paleta de verdes e grafite, tom de cada módulo, âmbar e vermelho só para atenção, cartões individuais de produtos, clientes e caixa. Mudaram a hierarquia, o espaço e a densidade. As cinco camadas de estilo que se sobrescreviam (1.135 linhas) viraram uma folha única, com cerca de metade do tamanho.

## Proteção dos dados

- Cópias automáticas no aparelho: uma por dia de uso (7) e uma antes de cada importação ou restauração (4), com botão Restaurar.
- Backup pelo menu Compartilhar no iPhone. No app instalado, o download comum abre só uma prévia.
- Lembrete após 7 dias sem backup, aviso de instalação e medidor de espaço.
- Se o sistema apagar o armazenamento com o app aberto, a próxima gravação recupera tudo.
- Restaurar mostra quantos registros entram e quantos saem. Importar o mesmo arquivo de novo avisa que nada mudou.

## Segurança e servidor

- Política de conteúdo restrita: só roda código do próprio site.
- O servidor envia a mesma política, encerra conexões paradas em 30 segundos, fecha o banco a cada pedido e guarda os 20 estados anteriores.
- Sincronização com limite de 30 segundos e mensagens claras. Em conflito, a cópia local é preservada.

## Compatibilidade verificada

- `core.js`, `manifest.json`, logo e ícones idênticos byte a byte aos anteriores.
- Atualização por cima do app antigo instalado: banco e indicadores iguais.
- Backup antigo restaurado na versão nova e backup novo restaurado na antiga.
- Uma venda gravada pela versão nova tem exatamente os mesmos campos.
- Banco SQLite antigo aberto pelo servidor novo.

As chaves novas no navegador (`monkey-sale-draft-v1`, `monkey-central-prefs-v1`, `monkey-central-copias-v1`) guardam só rascunho, preferências e cópias. Não entram no banco nem no backup.

## Mudanças nos testes existentes

- `browser-v3.cjs` nunca tinha sido executado e esperava um lucro errado: o custo pertence ao modelo, não à variante, como explica o README. A expectativa foi corrigida; a regra de negócio não mudou.
- Ajustados também o formato do preço (`120,00` em vez de `120.00`), o nome do cache, a inclusão do `vault.js` e a faixa de marcas, que rola na horizontal.
- `test_server.py` ganhou 3 testes, e `browser-iphone.cjs` é novo, com 15.

## Limites conhecidos

- Não houve teste em iPhone físico nem no Safari. Teclado, compartilhamento e áreas seguras foram simulados no Chromium. Confira no aparelho: uma venda completa, o teclado em Vender, Salvar backup e a abertura sem internet.
- O banco local comporta cerca de 5 MB, perto de 5 mil vendas. O app avisa, mas ainda não há como arquivar vendas antigas. É a próxima evolução recomendada: levar o banco para IndexedDB.
- O aplicativo não tem senha nem usuários separados. Proteja o iPhone com código.
- A sincronização continua manual e de cópia inteira.
