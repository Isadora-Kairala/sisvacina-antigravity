# Implementation Plan: SisVacina VE

## 1. Stack e Padrões Visuais
- **Framework:** React + TypeScript via Vite.
- **Estilização:** Tailwind CSS + Componentes Baseados em Shadcn/UI (acessíveis e responsivos).
- **Roteamento:** `react-router-dom` para navegação e controle de acesso baseado em perfil (RBAC).
- **Ícones e Utilitários:** `lucide-react` para iconografia e `date-fns` para manipulação de datas.
- **Cores Oficiais:** Azul Primário (`#2563EB` / `blue-600`) e Verde Sucesso (`#16A34A` / `green-600`).

## 2. Limpeza e Nova Estrutura de Diretórios
Todo o diretório `src/` existente será deletado e recriado com a seguinte organização:
- `src/components/`: Componentes reutilizáveis (Layouts, Sidebar, Header dinâmico, Badges de Status, Modais, Inputs).
- `src/pages/`: Organizado por domínios (`auth/`, `admin/`, `enfermeiro/`, `gerente/`, `digitador/`).
- `src/contexts/`: `AuthContext` para gerenciar a sessão ativa.
- `src/data/`: `mock.ts` rigorosamente preenchido com as exigências descritas.
- `src/utils/`: Utilitários para validação da regra de 90 dias, cálculo vacinal (D0, D+3, D+7, D+14) e cálculo de dose de soro.

## 3. Estrutura de Dados (Mocks Iniciais)
O arquivo `src/data/mock.ts` será o "banco de dados" local contendo exatamente:
- **Usuários:** Admin Sistema (000.000.000-01), Ana Paula (000.000.000-02, UPA), Carlos Eduardo (000.000.000-05, Hospital), Mariana (000.000.000-03), João Batista (000.000.000-04) + 3 Inativos.
- **Casos SINAN:** Pedro Henrique (D+3 ok, D+7 pendente), Fernanda (Finalizado), Bruno (D+3 atrasada), Camila (Rascunho, Soro), +2 Finalizados genéricos para o Digitador.
- **Solicitações de Soro:** Camila (Solicitado), Lucas (Entregue), Beatriz (Finalizado).
- **Notificações:** Fila com 3 enviadas, 2 falhas, 3 pendentes.

## 4. Roteamento e Autenticação (RBAC)
- **Login (`/login`):** Aceita apenas CPF e Senha. O CPF fará o "match" nos mocks para identificar o perfil.
- **Redirecionamentos por Perfil:**
  - Admin → `/admin/usuarios`
  - Enfermeiro → `/enfermeiro/sinan`
  - Gerente → `/gerente/dashboard`
  - Digitador → `/digitador/finalizados`
- O `Sidebar` será dinâmico, renderizando links diferentes de acordo com o perfil logado no `AuthContext`.

## 5. Módulo: Admin da VE
- **Gestão de Usuários:** Tabela (Nome, CPF, Email, Perfil, Situação). Filtros por Tipo e Status. Modal para "Novo Usuário" e Ações na tabela (Editar, Ativar/Inativar).
- **Configurações WhatsApp:** Formulário de parâmetros técnicos (Token mascarado, templates com variáveis `{{nome}}`, `{{data_dose}}`, relógio de disparo).
- **Relatórios:** Acesso compartilhado aos relatórios do Gerente.

## 6. Módulo: Enfermeiro
- **Gestão de SINAN:** Tabela das notificações da unidade com situação (Rascunho/Enviado).
- **Novo Formulário SINAN (As 6 Seções):**
  - *S1 (Identificação), S2 (Endereço), S3 (Notificação), S4 (Agravo)*.
  - *S5 (Esquema Vacinal):* Lógica inteligente de gatilho — ao marcar 1ª dose, as datas (D+3, D+7, D+14) são geradas automaticamente e marcadas com status de cor.
  - *S6 (Soro):* Ao marcar indicação de soro, dispara aviso de fluxo acoplado.
  - **Bloqueio 90 Dias:** Um *useEffect* (ou `onBlur` no MCV/CPF) verificará se já existe um formulário em até 90 dias e levantará um modal de bloqueio.
- **Formulário de Solicitação de Soro:** Cálculos (readonly) baseados no peso informado e campos específicos de administração.

## 7. Módulo: Gerente da VE
- **Gestão Geral:** Telas exclusivas para listar SINAN (Visão Ampla: Rascunho, Enviado, Finalizado, Cancelado) e Soros (Solicitado, Entregue, Finalizado).
- **Ações Avançadas:** Aprovar/Finalizar Formulários SINAN, Registrar Chegada de Soro (com modal de carimbo de tempo) e Cancelar Finalização exigindo preenchimento de justificativa.
- **Busca de Paciente (Timeline 360º):** Exibição unificada de dados do paciente, histórico SINAN, status de todas as doses do esquema com badges visuais e status de soro.
- **Relatórios (GER-11 a GER-20):** Seletor de período, tabela de visualização da listagem baseada no tipo de relatório (atrasos, faltas, aplicações) e botão "Exportar CSV".
- **Painel de Integração & WhatsApp:** Telas para forçar *sync* com sistemas externos e visualização da fila/falhas de disparos via WhatsApp.

## 8. Módulo: Digitador da VE
- **Listagem Segura:** Uma tabela que puxa do mock *apenas* formulários na situação `Finalizado`. Sem botões de edição ou deleção.
- **Visualização Otimizada para Digitação:** A tela de detalhes renderiza todos os campos de formulário como readonly. Ao lado de cada valor, um botão de ícone de prancheta (`ClipboardCopy`) permite copiar o conteúdo facilmente para colar no sistema do governo (SINAN Net).

## 9. Fases da Execução
1. **Fase 1 (Limpeza e Fundação):** Deletar pasta `src`, configurar Vite/Tailwind, criar estrutura base, injetar mocks restritos e tipagens TS.
2. **Fase 2 (Autenticação e Navegação):** Implementar Contexto, Login, Layouts e Sidebar Dinâmico com RBAC completo e proteção de rotas.
3. **Fase 3 (Core Clínico - Enfermeiro):** Construção do mega-formulário SINAN, isolando a regra dos 90 dias, painel vacinal automático (D0-D14) e integração de Soro.
4. **Fase 4 (Gestão e Relatórios - Admin e Gerente):** Montagem das tabelas com filtros, fluxos de aprovação, timeline do paciente e central de relatórios (GER 11-20).
5. **Fase 5 (Digitação e Polimento):** Criação da visão *Readonly* do Digitador com funcionalidade *Copy-to-Clipboard*, checagem final de UI e Cores.
