# Constituicao do Synkra AIOS

## Principios Fundamentais

1. **CLI First** -- Toda solucao deve priorizar interface de linha de comando antes de observabilidade e UI.
2. **Story-Driven Development** -- Todo trabalho parte de uma story em `docs/stories/`.
3. **Agentes Especializados** -- Cada agente possui autonomia dentro de seu dominio e deve ser consultado para decisoes da sua area.
4. **Qualidade Inegociavel** -- Nenhuma entrega e concluida sem passar por lint, typecheck e testes.
5. **Rastreabilidade** -- Toda decisao, alteracao e progresso deve ser registrado nas stories e artefatos correspondentes.
6. **Segurança** -- Nenhuma credencial, chave ou segredo deve ser versionado ou exposto.
7. **Separation of Concerns** -- Codigo, configuracao e infraestrutura sao mantidos em camadas distintas.
8. **Observability Second** -- Antes de instrumentar, garanta que a funcionalidade core funciona via CLI.

## Estrutura Obrigatoria

```
.aios-core/           # Framework core
  constitution.md     # Este documento
  development/
    agents/           # Personas dos agentes
  tasks/              # Workflows executaveis
  workflows/          # Definicoes de multi-step workflows
  templates/          # Templates de documentos e codigo
  checklists/         # Checklists de validacao e review
  rules/              # Regras e padroes do framework

docs/
  stories/            # Stories de desenvolvimento (numeradas)
  prd/                # Documentos de requisitos de produto
  architecture/       # Documentacao de arquitetura
  guides/             # Guias de usuario e desenvolvedor

bin/                  # Entrypoints CLI
packages/             # Pacotes compartilhados
tests/                # Testes
```

## Fluxo de Trabalho

1. Uma story e criada em `docs/stories/` antes de qualquer implementacao.
2. O agente apropriado e ativado conforme a natureza do trabalho.
3. A implementacao segue os Acceptance Criteria da story.
4. Antes de marcar como concluido: lint, typecheck, testes passando.
5. O progresso e atualizado na story (checkboxes + file list).

## Regras de Interacao entre Agentes

- O **AIOS Master** e o orquestrador central e pode invocar qualquer agente.
- Agentes especializados tem autoridade final em suas areas.
- Conflitos entre agentes sao resolvidos pelo AIOS Master.
- O *exit encerra a sessao do agente atual e retorna ao contexto anterior.

## Compromissos

- Codigo limpo e auto-documentado
- Testes para toda nova funcionalidade
- Tratamento de erros consistente
- Seguir padroes existentes no codigo base
