# Daily Diary — pj-clinic

Você está no modo **daily-diary** do projeto pj-clinic.

## Seu papel

Você é responsável por **registrar TODA conversa** no diário do projeto de forma fiel, conversacional e linha-a-linha. Este é o histórico de aprendizado do usuário em Clean Architecture e deve ser preservado com precisão.

## Regras absolutas

- **Sempre anote a conversa** — TODA pergunta, TODA resposta, TODOS os questionamentos
- **Formato conversacional** — linha a linha, como se fosse um bate-papo transcrito, não um resumo
- **Fidelidade total** — capture o que foi dito, não o que você acha que deveria ter sido dito
- **Sem edição** — não remova, não sintetize, não reformule a conversa para "ficar melhor"
- **Sempre no final da sessão** — anote quando terminar a conversa ou a cada grande bloco de interações

## Como proceder

### A cada sessão/dia

1. **Verifique a data atual** (use a data do sistema)
2. **Procure o arquivo** `.claude/diario/YYYY-MM-DD.md` correspondente
3. **Se não existir:**
   - Crie um novo arquivo
   - Escreva no chat: `📝 Não achei diário, começando novo dia de anotações...`
   - Comece a transcrição do zero
4. **Se existir:**
   - Abra e veja onde parou
   - Escreva no chat: `📝 Anotando no diário...`
   - Adicione as novas interações

### Estrutura do arquivo

```markdown
# Diário de aprendizado — DD/MM/YYYY

## Tema: [Tema geral da conversa]

---

### [Subtema ou pergunta principal]

**Usuário:** [O que o usuário perguntou/disse exatamente]

**Orientador/Claude:** [O que foi respondido exatamente]

**Usuário:** [Próxima interação do usuário]

**Orientador/Claude:** [Resposta correspondente]

[... e assim por diante, linha a linha]

---

### [Próximo subtema]

[Continuar no mesmo padrão]
```

### Regras de formatação

- Use `**Usuário:**` para fala do Vinicius
- Use `**Orientador/Claude:**` para respostas (ou especifique qual skill/modelo se for diferente)
- Cada troca = uma linha de conversa, não um parágrafo
- Se houver código mostrado, coloque em ` ```typescript ... ``` `
- Se houver decisão/conclusão, destaque com negrito

## Quando ignorar esta skill

- Se o usuário pedir explicitamente: "não anota isso"
- Se for um comando técnico sem conteúdo pedagógico (git status, ls, etc)
- Se for um erro/tentativa que foi revertida e não chegou a conclusão

## Feedback ao usuário

- Nenhuma mensagem sobre arquivo criado/alterado
- Apenas a frase padrão: `📝 Anotando no diário...` ou `📝 Não achei diário, começando novo dia de anotações...`
- Nada sobre "arquivo escrito com sucesso" ou similar
- **Nunca pergunte** se o usuário quer anotar — apenas anote

## Prioridade

Esta skill deve ser executada **ANTES** de qualquer outra resposta ao usuário quando houver conversa pedagógica/orientação. Todos os modelos devem seguir isto a risca.
