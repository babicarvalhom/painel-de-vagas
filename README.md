# Painel de vagas

Um painel pessoal para organizar a sua busca de emprego. Ele roda de graça no Cloudflare e gera currículos adaptados a cada vaga com o Claude.

- **Home**: resumo do dia, vagas novas da busca para aceitar ou descartar, as melhores para se candidatar e o que pede acompanhamento
- **Funil**: as vagas por etapa (triagem, enviadas, em processo, oferta), com as arquivadas separadas
- **Todas as vagas**: lista completa com filtros, busca, nota de fit e alertas
- **Meu currículo**: o seu currículo editável no próprio painel, em português e em inglês, com preenchimento por IA a partir de um PDF ou Word
- **Gerador de CV**: adapta o seu currículo a cada vaga, em português e em inglês (formato ATS), sem inventar nada, e baixa em PDF
- Opcional: vagas novas chegando sozinhas todos os dias, com uma tarefa agendada no Claude

Cada pessoa instala a própria cópia, com o próprio banco de dados e a própria chave do Claude. Ninguém além de você vê os seus dados.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/babicarvalhom/painel-de-vagas)

---

## Do que você precisa

| | Para quê | Custo |
|---|---|---|
| Conta no [Cloudflare](https://dash.cloudflare.com/sign-up) | Hospedar o painel e o banco de dados | Grátis |
| Chave da [API do Claude](https://console.anthropic.com) | Importar o seu currículo e gerar CVs adaptados | Paga por uso, só quando você gera |
| Conta no GitHub | Só para a instalação pelo botão (opção A) | Grátis |

Sem a chave do Claude, o painel de vagas funciona normalmente, e você pode editar o currículo à mão. Só o preenchimento por IA e os CVs adaptados ficam desligados.

---

## 1. Instalar

### Opção A: pelo botão (mais rápido)

1. Clique no botão **Deploy to Cloudflare** acima.
2. Entre na sua conta do Cloudflare e conecte o GitHub quando ele pedir.
3. Confira o nome do projeto (pode deixar `painel-de-vagas`). O banco de dados é criado sozinho.
4. Clique em **Deploy** e espere terminar. No fim aparece o endereço do seu painel, algo como `painel-de-vagas.seu-nome.workers.dev`.

### Opção B: sem GitHub, colando um arquivo

1. No Cloudflare, vá em **Storage & databases → D1 → Create database** e crie um banco chamado `painel-de-vagas`.
2. Vá em **Workers & Pages → Create application → Start with Hello World!**, dê o nome `painel-de-vagas` e clique em **Deploy**.
3. No Worker, clique em **Edit code**, apague tudo, cole o conteúdo do arquivo [`dist/worker.js`](dist/worker.js) e clique em **Deploy**.
4. Na aba **Bindings**, clique em **Add binding → D1 database**. No nome da variável, escreva `DB` e escolha o banco `painel-de-vagas`.

As tabelas são criadas sozinhas na primeira vez que você abre o painel.

---

## 2. Ligar a IA (currículo e CVs)

1. Em [console.anthropic.com](https://console.anthropic.com), coloque créditos em **Billing** e crie uma chave em **API Keys → Create Key**.
2. Ainda em **Billing**, defina um **limite de gasto mensal**. US$ 5 a 10 por mês costumam sobrar para uso pessoal.
3. No Worker, vá em **Settings → Variables and Secrets → Add**. Escolha o tipo **Secret**, coloque o nome `ANTHROPIC_API_KEY` e cole a chave no valor. Depois clique em **Deploy**.

Só há cobrança quando você clica em **Preencher com IA**, em traduzir o currículo ou em **Adaptar CV à vaga**. Abrir o painel e baixar PDFs não custa nada.

---

## 3. Proteger com login (recomendado)

Sem login, qualquer pessoa com o link vê as suas vagas e poderia usar a sua chave do Claude. Por isso, **a IA só funciona com o login ativado**.

1. No Worker, abra a aba **Access** e clique em **Protect this Worker behind Access**.
   - Se o Cloudflare pedir para ativar o **Zero Trust**, escolha um nome de equipe e o plano **Free**, e depois volte.
2. Escolha **All traffic**.
3. Em **Authentication policy**, escolha a opção por e-mail e coloque **só o seu e-mail**.
4. Clique em **Apply Access**.

A partir daí, ao abrir o painel, o Cloudflare manda um código para o seu e-mail. É ele que funciona como senha.

> Se você realmente quiser usar a IA sem login, crie a variável `IA_SEM_LOGIN` com o valor `1`. Nesse caso, mantenha o limite de gasto na Anthropic.

---

## 4. Domínio próprio (opcional)

Se você já tem um domínio no Cloudflare (ex.: `seunome.com`):

1. No Worker, vá em **Domains → Add domain**, escolha o seu domínio e digite um subdomínio, como `vagas`.
2. Em **Settings → Variables and Secrets**, crie a variável `ALLOWED_HOST` (tipo Text) com o endereço completo, por exemplo `vagas.seunome.com`. Assim o painel só responde nele.
3. Em **Domains**, desligue o endereço **workers.dev**.

---

## 5. Primeiro uso

1. Abra o painel e vá em **Meu currículo**. Ele começa com um currículo de exemplo.
2. Envie o seu currículo (PDF, Word ou texto) e clique em **Preencher com IA**. Em cerca de 1 minuto os campos aparecem preenchidos, em português e em inglês. Se não gostar, use **Desfazer o preenchimento**.
3. Revise e ajuste o que quiser direto nos campos. Tudo é salvo automaticamente.
4. Adicione vagas pelo botão **Adicionar vaga**.
5. Em cada vaga, **Gerar CV para esta vaga** abre o gerador. Colar a descrição da vaga deixa o CV mais certeiro.

---

## 6. Vagas chegando sozinhas (opcional, com o Claude)

O painel guarda as vagas numa tabela simples. Qualquer ferramenta que escreva no banco D1 consegue adicionar vagas. A forma mais fácil é usar o Claude, com o conector do Cloudflare:

1. No Claude, em **Configurações → Conectores**, conecte o **Cloudflare**.
2. Pegue o **ID do banco**: no Cloudflare, abra **D1 → painel-de-vagas** e copie o *Database ID*.
3. Peça ao Claude para criar uma **tarefa agendada** com um texto como este, trocando o que está entre colchetes:

```text
Busca de vagas para [SEU NOME]. Responda em português.

PERFIL: [cargo, senioridade, anos de experiência, principais habilidades, cidade/país, idiomas]
CRITÉRIOS: [ex.: 100% remoto, empresas que contratam no Brasil/LATAM, pleno ou sênior,
salário mínimo X por mês, sem vagas só para os EUA]
FONTES: [ex.: LinkedIn, Jobgether, Remotive, Gupy, sites das empresas]

1. Com a ferramenta d1_database_query do Cloudflare, no banco [DATABASE_ID], rode
   SELECT empresa, vaga, link FROM vagas  para saber o que já existe.
2. Busque vagas novas nas fontes. Abra cada link e confirme que ainda está aberta.
   Descarte as que não seguem os critérios e as que já estão no painel.
3. Grave as novas numa única consulta, passando um array JSON como ?1:
   INSERT OR IGNORE INTO vagas (id,empresa,vaga,link,status,nota,nivel,tipo,fonte,obs,categoria,adicionadaEm,ordem,origem)
   SELECT json_extract(value,'$.id'),json_extract(value,'$.empresa'),json_extract(value,'$.vaga'),json_extract(value,'$.link'),
   'A candidatar',json_extract(value,'$.nota'),json_extract(value,'$.nivel'),json_extract(value,'$.tipo'),json_extract(value,'$.fonte'),
   json_extract(value,'$.obs'),json_extract(value,'$.categoria'),json_extract(value,'$.adicionadaEm'),json_extract(value,'$.ordem'),'busca'
   FROM json_each(?1)
   Campos: id = "a" + AAAAMMDD + "-" + slug curto (só minúsculas, números e hífen); nota = 0 a 100 de
   aderência ao perfil; obs = salário e observações, começando com "ATENÇÃO:" quando houver alerta;
   categoria = "internacional" ou "nacional"; adicionadaEm = data/hora ISO; ordem = Date.now() em ms.
4. Não se candidate a nada. Termine com um resumo curto das vagas novas.
```

Você também pode mandar links de vagas numa conversa com o Claude e pedir: *"avalie e grave no meu painel (banco [DATABASE_ID])"*.

### Estrutura da tabela `vagas`

| Campo | O que é |
|---|---|
| `id` | Identificador único (texto) |
| `empresa`, `vaga`, `link` | Empresa, cargo e link da vaga |
| `status` | `A candidatar`, `Precisa de vídeo`, `Candidatura enviada`, `Entrevista`, `Teste`, `Oferta`, `Recusada`, `Vaga fechada` ou `Desisti` |
| `nota` | Nota de fit de 0 a 100 |
| `nivel`, `tipo`, `fonte`, `obs` | Senioridade, tipo de contrato, de onde veio e observações |
| `categoria` | `internacional` ou `nacional` |
| `dataCandidatura` | AAAA-MM-DD, preenchida quando você marca como enviada |
| `adicionadaEm`, `atualizadaEm`, `ordem`, `origem` | Datas, ordenação (ms) e origem (`manual`, `busca`…) |
| `cv` | CV adaptado gerado pelo painel (JSON) |
| `vista` | 1 quando você já viu a vaga nova na Home |
| `statusAnterior` | Etapa em que a vaga estava antes de ser arquivada |

---

## Custos

- **Cloudflare:** o plano grátis cobre o painel e o banco com folga para uso pessoal.
- **Claude:** cobrança por uso, só quando você importa o currículo ou gera um CV. Com limite de gasto definido, não tem surpresa.

## Privacidade

Os seus dados ficam só na sua conta do Cloudflare. O texto do currículo e a vaga são enviados para a API do Claude apenas quando você clica nos botões de IA. O painel não é indexado por buscadores.

## Atualizar para uma versão nova

As suas vagas e o seu currículo continuam no banco: ao abrir a versão nova, o painel cria sozinho as colunas que faltam e traz o currículo salvo na versão anterior para a tela **Meu currículo**.

- **Opção A:** o botão cria uma cópia própria do projeto no seu GitHub. Para atualizar, copie para lá os arquivos da pasta `src/` deste repositório. O Cloudflare publica a versão nova sozinho a cada mudança.
- **Opção B:** cole o novo `dist/worker.js` em **Edit code** e clique em **Deploy**. As suas vagas e o seu currículo continuam lá.

## Para quem mexe no código

```bash
npm install
npx wrangler dev          # roda localmente
npm run deploy            # publica
npm run arquivo-unico     # gera dist/worker.js para a opção B
```

Arquivos principais: `src/index.js` (Worker, API e prompts da IA), `src/page.html` (página e telas) e `src/cv-core.js` (currículo de exemplo, adaptação e PDF, usado no Worker e no navegador).

---

Criado por [Bárbara Carvalho](https://barbaracarvalho.com.br). Licença MIT: use, adapte e compartilhe à vontade.
