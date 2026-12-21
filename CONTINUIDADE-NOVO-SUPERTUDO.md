# Novo-Supertudo — Continuidade do projeto

Última atualização: 20/12/2026

## 1. Objetivo do projeto

Criar uma evolução do Super Tudo antigo, com arquitetura moderna, interface profissional, boa experiência de uso e código sustentável.

O Novo-Supertudo é um projeto independente do Super Tudo antigo. Ele não deve ser uma reconstrução simplificada: deve aproveitar o que for útil, preservar as funcionalidades que funcionam e construir uma experiência melhor.

O sistema deve ser:
- Rápido e fácil de usar.
- Profissional e visualmente consistente.
- Adaptável a celulares, tablets e computadores.
- Seguro para vários usuários.
- Organizado para receber novas funcionalidades.
- Acessível, responsivo e fácil de manter.

O aplicativo atende exclusivamente ao supermercado do usuário. **Não haverá arquitetura multiempresa nem SaaS.**

Este documento é a fonte central de continuidade do projeto. Deve ser suficientemente completo para que outro profissional ou outra IA consiga continuar o trabalho sem perder decisões, contexto ou requisitos.

**Status:** planejamento aprovado; atualização documental autorizada; **programação não autorizada**. Nenhuma funcionalidade descrita neste documento está implementada.

### Diretriz permanente: evolução do Super Tudo antigo

O Novo-Supertudo deve ser uma evolução do Super Tudo antigo, e não uma reconstrução simplificada que descarte funcionalidades existentes.

Antes de projetar cada módulo:
- Inspecionar o código existente no repositório antigo `AFSKY001/super-tudo`, em modo somente leitura.
- Analisar testes, documentação, dependências e comportamentos.
- Identificar recursos existentes e preservar os que funcionam.
- Separar funcionalidades implementadas, incompletas, defeituosas e apenas planejadas.
- Pesquisar referências profissionais na internet, incluindo produtos reais e diretrizes de UX.
- Comparar soluções, identificar boas práticas e problemas.
- Propor melhorias funcionais, visuais e técnicas.
- Validar a proposta antes de qualquer implementação.

Classificação obrigatória de cada recurso:
- **Preservar:** funciona e deve continuar.
- **Aprimorar:** funciona, mas pode ser melhorado.
- **Corrigir:** existe, porém está incompleto ou defeituoso.
- **Acrescentar:** não existe e foi aprovado para ser criado.
- **Retirar:** somente com justificativa e autorização.

Não iniciar programação sem autorização expressa.

## 2. Repositório, dados e limites do projeto

- Repositório do Novo-Supertudo: https://github.com/AFSKY001/Novo-Supertudo
- Repositório antigo, usado como referência funcional: https://github.com/AFSKY001/super-tudo
- Branch principal: `main`. Após cada etapa, fazer commit na `main` e confirmar no GitHub que o commit chegou lá, informando o hash completo.
- Arquivo obrigatório de continuidade: `CONTINUIDADE-NOVO-SUPERTUDO.md`, na raiz do repositório. Deve ser lido antes de qualquer trabalho e atualizado após cada etapa relevante.
- Não repetir decisões já tomadas; registrar apenas decisões novas.
- O repositório antigo `AFSKY001/super-tudo` pode ser lido como referência funcional (código, testes, documentação e dependências), **sem nenhuma alteração**.
- Não alterar outros repositórios nem seus dados sem autorização explícita.
- Não usar CircleCI nem Snyk. Preferir economizar execuções do GitHub Actions e não criar pipelines desnecessários.
- Não modificar configurações de infraestrutura sem autorização.
- Não afirmar que algo foi testado, publicado ou alterado sem confirmação real.
- O Super Tudo antigo tem projeto Supabase próprio e não deve sofrer alterações.
- O repositório é público: IDs de projetos e chaves não são registrados neste arquivo.

### Limites da autorização atual

A atualização documental está autorizada, assim como a leitura do repositório antigo como referência. **Não está autorizado:**
- Criar ou alterar código, telas, componentes ou funcionalidades, inclusive no repositório antigo.
- Instalar dependências.
- Criar ou modificar schemas, tabelas, migrações ou políticas RLS.
- Alterar Supabase, autenticação ou banco de dados.
- Modificar Cloudflare ou configurações de infraestrutura.
- Alterar o Gestor de Visitas.
- Publicar ou implantar qualquer aplicativo.

## 3. Arquitetura e infraestrutura

Decisões aprovadas (Pacote 2):

- Projeto Supabase próprio do Novo-Supertudo, separado do Gestor de Visitas (decisão do usuário em 20/12/2026, com o Super Tudo antigo já removido; a conta fica com dois projetos). Projeto criado em 20/12/2026, região sa-east-1, com o mesmo padrão de região do Gestor. Os IDs de projeto não são registrados neste repositório público.
- Dados e tabelas próprios do Novo-Supertudo, separados dos do Gestor de Visitas.
- Esquema exclusivo `novo_supertudo`.
- Os dados atuais do Gestor de Visitas permanecem em `public`.
- PostgreSQL.
- Supabase Auth.
- RLS em todas as tabelas, com isolamento por usuário via `auth.uid()`.
- Supabase Storage privado para anexos.
- Edge Functions para operações administrativas e sensíveis.
- GitHub para código e histórico.
- Cloudflare Pages para hospedagem.
- Migrações SQL versionadas.
- Nunca colocar `service_role` ou secret key no frontend.
- Não compartilhar registros operacionais entre o Novo-Supertudo e o Gestor de Visitas.
- Não modificar dados do Gestor de Visitas, nem migrar dados, sem autorização.
- Não alterar configurações globais de autenticação sem avaliar o impacto nos dois aplicativos.

Detalhes técnicos de implementação do esquema `novo_supertudo` ficam sujeitos à validação antes da implementação.

### Diagnóstico Supabase (histórico, de 20/12/2026)

Diagnóstico realizado em 20/12/2026. **Registro histórico: não declarar que essas configurações continuam iguais sem nova verificação.**

- Projeto "gestor-de-visitas" saudável.
- PostgreSQL 17.6.1.063, região `sa-east-1`.
- Schema `novo_supertudo` ainda não criado no momento do diagnóstico.
- Dados do Gestor de Visitas permanecem no schema `public`.
- O Novo-Supertudo utilizará schema exclusivo `novo_supertudo`.
- Projeto Supabase próprio do Novo-Supertudo, criado em 20/12/2026 (decisão do usuário, registrada na seção 2). Não usar o projeto do Gestor de Visitas para o Novo-Supertudo.
- Não alterar tabelas, políticas, autenticação ou configurações globais do Gestor de Visitas sem autorização.

### Hospedagem e domínio (Pacote 9)

- Durante o desenvolvimento, usar **Cloudflare Pages gratuito**.
- Domínio próprio somente antes da publicação oficial.
- Cada aplicativo terá seu próprio domínio Cloudflare.
- Nome do domínio: ainda não definido. Depois da definição, configurar os Redirect URLs permitidos no Supabase.

### Escolha de tecnologia

- Framework e bibliotecas: **aprovados** (ver acima). Pendente apenas a validação das versões.
- **Stack aprovada pelo usuário em 20/12/2026:** React, TypeScript, Vite, Supabase JS, React Router, TanStack Query, React Aria Components e CSS próprio com variáveis e módulos. Versões exatas ainda não foram instaladas nem validadas (ver seção 49).

## 4. Arquitetura modular e organização única

### Organização única

- A tabela `Organizações` representa **exclusivamente uma única organização: o supermercado**.
- **Não haverá arquitetura multiempresa nem SaaS.**
- Usuários, setores e registros estarão vinculados a essa organização única.

### Módulos

- O aplicativo terá módulos integrados, mas cada módulo manterá suas próprias regras e registros.
- A base compartilhada poderá conter usuários, setores, permissões, anexos, notificações e auditoria.
- O Painel poderá consolidar dados de diferentes módulos, respeitando as permissões do usuário.
- A inteligência só poderá analisar informações às quais tenha acesso autorizado.
- Os relacionamentos entre módulos deverão preservar identificadores e histórico.
- O Gestor de Visitas continuará funcionando separadamente durante o desenvolvimento do Novo-Supertudo.
- Depois de concluído e testado, o Gestor de Visitas poderá ser incorporado como módulo, preservando funções e histórico.
- A integração futura deverá avaliar cuidadosamente a autenticação compartilhada.
- Não modificar tabelas, dados, políticas ou configurações do Gestor de Visitas sem plano de migração e autorização expressa.

## 5. Diretriz obrigatória para decisões de design

Todas as decisões de design e experiência devem ser fundamentadas em pesquisa, evidências, documentação oficial e referências profissionais, não apenas em opinião.

### Hierarquia de referências

1. **Apple Human Interface Guidelines — referência prioritária.**
   - https://developer.apple.com/design/human-interface-guidelines/
2. **Google Material Design 3 — referência complementar.**
   - https://m3.material.io/
3. **Pesquisa independente:** Nielsen Norman Group, Baymard Institute, estudos acadêmicos e testes reais de usabilidade.

Não copiar literalmente interfaces da Apple ou do Google. Adaptar os princípios comprovados ao contexto do supermercado e às tarefas reais dos usuários.

### Processo para cada decisão

- Pesquisar antes de recomendar.
- Apresentar as fontes e explicar o que elas sustentam.
- Comparar alternativas e explicar vantagens, limitações e impactos em celular e computador.
- Diferenciar evidência, convenção, hipótese e opinião.
- Não apresentar preferência pessoal como fato científico.
- Quando não houver evidência suficiente, informar isso e propor teste.
- Pesquisar referências específicas antes de projetar cada tela.
- Avançar uma decisão por vez e aguardar aprovação.

## 6. Identidade visual e experiência

### Regra permanente: identidade própria

O aplicativo não pode ter aparência de produto genérico criado por IA. O design deve ter identidade própria, ser profissional, elegante e funcional.

Evitar:
- Excesso de cartões.
- Gradientes e efeitos decorativos sem função.
- Sombras exageradas.
- Elementos arredondados indiscriminadamente.
- Ícones sem propósito.
- Dashboards visualmente carregados.
- Chatbots e assistentes conversacionais nesta fase.

Priorizar:
- Hierarquia visual.
- Listas e tabelas profissionais.
- Formulários eficientes.
- Informação útil.
- Componentes consistentes.
- Referências de produtos profissionais reais.
- Pesquisa específica antes de projetar cada tela.

### Paleta — Petróleo, jade e gelo (aprovada)

| Papel | Cor | Código |
|---|---|---|
| Dominante | Gelo | `#F1F5F4` |
| Secundária | Petróleo | `#183B43` |
| Destaque | Jade | `#18A999` |

A proporção 60–30–10 é referência, não regra rígida. Variações de luminosidade e cores semânticas podem ser usadas para estados, erros, alertas e confirmações.

### Aparência

- Temas claro e escuro.
- Não usar preto absoluto no modo escuro; preservar contraste, hierarquia e conforto visual.
- Evitar excesso de azul e aparência genérica.
- Evitar elementos decorativos sem função e ícones aleatórios.

### Refinamentos visuais (aprovados)

- Raios concêntricos.
- Bordas adaptativas.
- Cores em OKLCH.
- Profundidade no tema escuro.
- Gradientes funcionais, usados apenas quando tiverem função, sem caráter decorativo.

### Tipografia (aprovada)

- Família: **Inter**, compacta e funcional.
- Escala: títulos de página 24 px; títulos de seção 18 px; conteúdo 14–16 px; informações auxiliares 12 px.
- Pesos: Regular 400, Medium 500 e Semibold 600.
- Espaçamento adaptativo: títulos ~1,2×; textos comuns ~1,5×; listas curtas compactas; observações longas com espaçamento confortável; formulários com espaço suficiente para leitura e interação.
- Ampliação de texto de até 200%, sem cortes, sobreposições ou perda de funcionalidades.
- Valores são pontos de partida, ajustáveis conforme testes.

### Ícones (aprovados)

- Estilo e estados: contornados quando inativos, preenchidos quando selecionados, sempre com rótulo visível (opção B).
- Família: **Material Symbols, estilo Outlined**, com preenchimento no item selecionado.
- Tamanho visual: 24 dp.
- Área de toque: 48×48 dp, com pelo menos 8 dp entre alvos.
- Peso: 400. Tamanho óptico: automático.
- Rótulo sob o ícone: 12 px, aprovado com teste; passar para 14 px se algum nome cortar ou ficar pequeno demais no celular.
- Espaço entre ícone e rótulo: 4 dp como valor inicial (Pacote 9), a confirmar em teste.
- Microanimações discretas nos ícones, respeitando acessibilidade.
- Uma única família visual, com consistência entre celular, tablet e computador. Desenhos simples e reconhecíveis. Sem emojis como ícones funcionais.

## 7. Navegação e layout

### Celular (aprovado)

Barra inferior com cinco itens, nesta ordem: **Painel, Rotina, Conferência, Gestão, Ajustes** (revisada na seção 45). Ícones e nomes sempre visíveis. Aplica-se a telas compactas, abaixo de 600 dp.

### Computador (aprovado)

Menu lateral expansível e recolhível.
- Expandido: ícones com nomes.
- Recolhido: ícone com nome abaixo, em coluna estreita, para manter a regra de rótulos visíveis.

### Tablet (aprovado)

- Telas a partir de 600 dp: menu lateral, o mesmo do computador.
- Telas abaixo de 600 dp: barra inferior.

### Painéis, formulários e proteção de dados (aprovados)

- Painéis inferiores expansíveis no celular.
- Formulários extensos em tela inteira.
- Proteção contra perda de alterações não salvas.

### Organização do conteúdo (aprovada)

- Listas como padrão para tarefas, registros, históricos, informações operacionais e comparações.
- Cartões apenas quando agruparem informações relacionadas, apresentarem indicadores ou resumos e destacarem informações importantes.
- Essencial primeiro: informações complementares em detalhes ou expansões, sem esconder ações ou informações essenciais.
- Evitar excesso de conteúdo simultâneo.

### Ações (aprovadas)

- Junto ao conteúdo: adicionar próximo ao título ou à lista; editar junto ao item; salvar e confirmar próximos ao formulário.
- Excluir e cancelar visualmente diferenciados das ações principais.
- Ações secundárias em menus, quando não prejudicarem a descoberta.
- Botões fixos inferiores apenas em casos justificados, como formulários longos.
- Evitar botões flutuantes indiscriminadamente.

### Formulários (aprovados)

- Rótulos permanentes acima dos campos. Placeholders não substituem rótulos.
- Uma coluna como padrão. No computador, campos curtos e relacionados podem ficar lado a lado.
- Campos longos ocupam a largura inteira. Preservar sequência lógica de preenchimento.
- Erros próximos ao campo, com mensagens que expliquem como corrigir. Evitar validações que interrompam a digitação sem necessidade.

### Diálogos, confirmações e exclusões (Pacote 9)

- Diretrizes aprovadas no Pacote 9. Os detalhes completos desse conjunto não foram reproduzidos nesta conversa; confirmar o texto integral antes da implementação.
- Já aprovado antes: ações de excluir e cancelar visualmente diferenciadas das ações principais; ações destrutivas não devem ser o caminho padrão.

### Estados vazios e ações contextuais (Pacote 9)

- Estados vazios explicativos: informar o que ainda não existe e por que, sem dados fictícios.
- Ações contextuais: oferecer a próxima ação relevante junto ao estado vazio.
- Respeita a regra de não criar conteúdo de exemplo sem autorização.

## 8. Padrões de feedback de interação

### Regra essencial

Usar somente os padrões que fizerem sentido para as funcionalidades reais do aplicativo. Não implementar todos os padrões indiscriminadamente e não criar funcionalidades para justificar efeitos.

### Padrões aplicáveis, conforme o contexto

1. **Carrega e confirma:** salvar, criar, enviar e concluir operações reais com o servidor.
2. **Segurar para confirmar:** somente para ações excepcionalmente críticas.
3. **Feedback animado de erro:** campos inválidos e formulários, sem depender do movimento para transmitir a informação.
4. **Favoritar com resposta imediata:** somente se existir funcionalidade real de favoritos.
5. **Transição de elemento compartilhado:** somente quando ajudar a compreender a navegação.
6. **Copiado:** códigos, links e identificadores que possam ser copiados.
7. **Explicação de botão desativado:** informar o que falta ou qual condição impede a ação.
8. **Menu de ações adicionais:** somente onde houver várias ações secundárias relevantes.
9. **Interruptor com mola:** configurações que realmente usem interruptores.
10. **Desfazer:** ações reversíveis, quando a recuperação estiver garantida.
11. **Progresso real:** uploads, exportações e operações demoradas com progresso mensurável.
12. **Feedback háptico:** somente em eventos relevantes e quando suportado pelo dispositivo.

### Padrões excluídos do escopo atual

- Arrastar para confirmar.
- Vidro líquido.
- Assinatura ou paywall, pois não há assinatura planejada.

*Observação de documentação: a numeração dos padrões excluídos segue o catálogo original de 15 padrões, enquanto a lista aplicável acima foi renumerada. Antes da implementação, confirmar a correspondência de cada item.*

### Seis estados dos controles importantes

1. Normal.
2. Pressionado, com redução visual discreta de aproximadamente 3%.
3. Carregando.
4. Sucesso.
5. Erro.
6. Desativado.

Todos devem ter feedback visual e textual e rótulos acessíveis.

Regras:
- Sucesso somente após confirmação real.
- Erro deve explicar o problema.
- Preservar dados quando uma operação falhar.
- Botões desativados devem explicar o motivo quando aplicável.
- Bloquear segundo toque durante operações em andamento.
- Implementar idempotência ou proteção equivalente no servidor.
- Não confundir bloqueio visual com segurança contra duplicidade.
- Respeitar redução de movimento.
- Animações normalmente entre 150 e 200 ms; até 400 ms apenas quando justificado.
- Alvos de toque: pelo menos 44×44 pt no contexto iOS e buscar 48×48 dp em Android e web.
- Compatibilidade com leitores de tela.
- Componentes reutilizáveis, definidos após a escolha tecnológica e a inspeção do código.

### Testes de interação obrigatórios

- Internet lenta.
- Dois toques rápidos.
- Erro do servidor.
- Conexão interrompida durante envio.
- Cancelamento de compra, apenas se futuramente existir compra.
- Redução de movimento ativada.
- VoiceOver e TalkBack.
- Celulares antigos.
- Permissão negada.
- Repetição de requisições e idempotência.
- Preservação dos dados após falhas.

## 9. Estrutura funcional

O aplicativo terá cinco módulos principais.

**Painel:** resumo geral, indicadores, alertas, pendências, atalhos e informações conforme as permissões do usuário.

**Rotina:** tarefas e atividades, responsáveis, prazos, acompanhamento, conclusões e histórico. Deve preservar e evoluir a Rotina do Super Tudo antigo (seção 25).

**Desemp.:** indicadores, resultados, produtividade, comparações, relatórios e análises por período, setor e outros filtros autorizados. Corresponde ao módulo "Desempenho" do Super Tudo antigo.

**Gestão:** conforme a estrutura aprovada na seção 28: **Lançamentos** (temperaturas, perdas, vencidos, avariados, recebimento de frios, pedidos para compras e movimentação), **Rotina**, **Avaliações** e **Equipe**. Não acrescentar outros módulos ao menu Gestão sem aprovação.

**Ajustes:** usuários, cargos, permissões, organização, configurações e preferências.

Recursos compartilhados: pesquisa, filtros, histórico, comentários e menções, anexos, notificações, auditoria e exportação em PDF e Excel (seção 26).

Recursos do Super Tudo antigo ainda sem classificação definitiva (Conferência, Estoque, Bloco de Notas, hierarquia de setores e sincronização): ver seção 24.

## 10. Autenticação, usuários e permissões

- Supabase Auth. Cada usuário tem login próprio, com e-mail e senha.
- Usuários, setores e registros estão vinculados à organização única (o supermercado).
- O administrador pode:
  - gerenciar usuários;
  - criar e personalizar cargos;
  - definir permissões por módulo;
  - configurar exceções individuais;
  - controlar o alcance dos dados de cada usuário;
  - vincular usuários a um ou mais setores.
- Permissões CRUD independentes: Create (cadastrar), Read (visualizar), Update (editar), Delete (excluir).
- Permissões administrativas específicas para gerenciar usuários, cargos, permissões e configurações.
- Alcance dos dados configurável por usuário e por módulo, por exemplo: organização inteira; setores selecionados; registros atribuídos ao usuário; registros criados pelo usuário; registros ou grupos específicos.
- Permissões herdadas do cargo podem receber exceções individuais, respeitando a autoridade administrativa.

**Regra fundamental:** esconder botões não é segurança. As restrições devem ser impostas também pelo banco, por meio de RLS.

Sem autorização, exibir: "Você não tem acesso a esta funcionalidade."

Alterações administrativas devem ser registradas, e o sistema deve impedir a exclusão ou desativação acidental do último administrador.

A inteligência só analisa informações às quais o usuário tenha acesso autorizado.

Experiência por função (detalhada na seção 26.5): funcionário, encarregado, gerente e administrador, com um único aplicativo e acesso adaptado às permissões.

## 11. Inteligência integrada

**Fora do escopo inicial:** assistente conversacional. Não criar chatbot, tela de conversa com IA, botão flutuante de assistente, campo para perguntas à IA nem interface de chat.

A inteligência deve funcionar de forma discreta e proativa, dentro dos módulos.

### Modelo híbrido

- Regras determinísticas para cálculos, validações e situações previsíveis.
- IA para interpretação, identificação de padrões, anomalias, análise de mudanças e recomendações, quando agregar valor.

### Uso por módulo

- **Painel:** destacar situações importantes, identificar pendências e resumir mudanças relevantes.
- **Rotina:** identificar atrasos, detectar tarefas recorrentes, encontrar gargalos e padrões de execução.
- **Desemp.:** detectar tendências, comparar resultados, explicar variações e identificar anomalias.
- **Gestão:** identificar inconsistências, detectar oportunidades de melhoria e analisar informações autorizadas.

### Regras da inteligência

- Análises proativas, sem depender de perguntas.
- Alertas e recomendações com explicação da origem.
- Informar períodos e dados utilizados.
- Diferenciar fatos de estimativas e apresentar grau de confiança quando houver estimativas.
- Respeitar integralmente permissões e alcance dos dados.
- **Nenhuma sugestão executa alterações automaticamente.** Nenhuma alteração é executada automaticamente sem confirmação de usuário autorizado.
- **O aplicativo deve funcionar mesmo quando a IA estiver indisponível.** Os recursos baseados em regras não dependem de IA.

### Arquitetura de IA e provedores (Pacote 9)

- Arquitetura **independente de provedor**: a troca de provedor de IA não exige reconstruir o aplicativo.
- **Gemini** como candidato inicial para testes.
- **Custo obrigatório de R$0 nos testes:** sem contratação e sem cobrança automática.
- Nenhuma assinatura ou plano pago deve ser ativado sem aprovação expressa do usuário.

### Custos (pendente)

- Usar regras programadas sempre que forem suficientes.
- Acionar IA apenas quando agregar valor.
- Processar operações sensíveis no servidor.
- Registrar consumo e permitir controle administrativo.
- Não presumir gratuidade de API de IA para uso além dos testes. Qualquer uso pago exige definição de limite e aprovação expressa.
- **Limites de custo ainda não definidos** para o uso além dos testes.

## 12. Notificações e comunicação

Prever notificações no aplicativo, e-mail e push, para lembretes, atribuições, atrasos, conclusões, resumos, comentários, menções e anexos ou fotografias.

Permitir configurações individuais e administrativas.

## 13. Fluxos, dados e rastreabilidade

Fluxos previstos: cadastro rápido; edição protegida; atribuição de responsáveis; acompanhamento; conclusão; cancelamento; reabertura autorizada; exclusão recuperável conforme permissões, com restauração autorizada.

O banco deve contemplar: a organização única (o supermercado), setores, usuários e vínculos, cargos, permissões, exceções individuais, alcance dos dados, tarefas e atividades, modelos de rotina, ocorrências, indicadores, registros de desempenho, comentários, anexos, notificações, preferências e auditoria. Relacionamentos devem preservar autoria, organização, setor, responsáveis e histórico.

Operações importantes devem registrar: usuário responsável, data e hora, operação realizada e valores anteriores e posteriores, quando aplicável.

O histórico de auditoria deve ser protegido contra alterações por usuários comuns.

## 14. Funcionamento, desempenho e proteção

- Aplicativo prioritariamente online.
- Rascunhos protegidos, sincronização pendente explícita e recuperação de alterações após fechamento ou falha.
- Estados claros de carregamento e conexão, com tratamento de internet instável.
- Confirmação real de salvamento: nunca apresentar uma gravação como concluída quando o servidor não confirmou.
- Prevenção de duplicações e conflitos.
- Paginação, consultas otimizadas, índices e carregamento progressivo.
- Monitoramento de erros, backup, exportação administrativa e testes de restauração.
- Não prometer funcionamento offline completo sem implementação e testes.

## 15. Animações e acessibilidade

### Animações (aprovadas no Pacote 9)

- Duração entre **150 e 200 ms** para transições e microanimações.
- Até 400 ms somente quando justificado.
- Movimento discreto, com função de feedback, não decorativo.
- Respeitar `prefers-reduced-motion`: reduzir ou remover o movimento quando a preferência estiver ativa.

### Acessibilidade (aprovada)

- Contraste adequado, foco visível, alvos de toque adequados e navegação por teclado.
- Ampliação de texto até 200%.
- Compatibilidade com leitores de tela, incluindo VoiceOver e TalkBack.
- Validação final ainda deve ser feita em testes reais.

## 16. Auditoria preliminar de LGPD e CDC

A auditoria preliminar foi limitada à documentação existente, porque o repositório ainda não contém aplicativo, telas, dependências, site ou código. Não há base para declarar conformidade.

### Requisitos futuros

- Minimização de dados.
- Inventário de dados, finalidades, bases legais e retenção.
- Inventário de SDKs, analytics e rastreadores.
- Consentimento para rastreadores não essenciais, quando aplicável.
- Tratamento adequado de dados enviados a provedores de IA, com minimização do que é enviado.
- Processos de acesso, correção, exportação e eliminação de dados, quando cabíveis.
- Proteção de credenciais e segredos.
- Plano de resposta a incidentes.
- Canal de privacidade.
- Contratos com fornecedores e operadores.
- Transparência sobre compartilhamento de dados.
- Identificação empresarial e contatos exigíveis antes de eventual publicação pública.
- Auditoria das licenças das dependências quando forem escolhidas.
- Avaliação de transferências internacionais.

### Dependências a validar antes da publicação

- Validação jurídica das bases legais e obrigações aplicáveis.
- Validação operacional dos contratos com fornecedores e provedores de IA.
- Dados empresariais oficiais: não registrados aqui. Não inventar CNPJ, endereço, e-mail empresarial, contratos, certificações ou dados da empresa.

Não declarar que esses requisitos foram implementados ou juridicamente validados.

## 17. Testes e qualidade

Quatro níveis de teste:

1. Testes unitários.
2. Testes de integração.
3. Testes de segurança e permissões.
4. Testes reais em celulares, tablets e computadores.

A validação deve cobrir autenticação, RLS, CRUD, alcance de dados, anexos, notificações, relatórios, inteligência, recuperação de alterações e os testes de interação da seção 8.

## 18. Ambientes e publicação

- Desenvolvimento, ambiente de testes e produção, separados.
- GitHub para código e Cloudflare Pages para hospedagem (gratuito durante o desenvolvimento).
- Domínio próprio somente antes da publicação oficial.
- Supabase com migrações versionadas.
- Testes antes de cada publicação.
- Possibilidade de reversão.

## 19. Ordem oficial de desenvolvimento

*Válida somente quando a programação for autorizada.*

Antes de projetar qualquer módulo, aplicar a diretriz de evolução da seção 1: inspecionar o módulo correspondente do Super Tudo antigo, classificar seus recursos e validar a proposta.

1. Fundação: projeto, autenticação, organização, usuários, cargos, permissões, banco e segurança.
2. Estrutura principal: navegação, identidade visual, componentes compartilhados, Painel e configurações gerais.
3. Módulos operacionais: Rotina, Gestão e Desemp., na ordem da auditoria da seção 24 e com a preservação da seção 25.
4. Recursos compartilhados: notificações, comentários, anexos, pesquisas, filtros e exportações.
5. Inteligência integrada: detecção automática, análises, alertas explicativos e recomendações.
6. Validação e publicação: testes completos, segurança, desempenho, restauração e liberação.

Construção incremental obrigatória: concluir e testar cada etapa antes de avançar.

## 20. Critérios de conclusão

O aplicativo só será considerado pronto quando:
- Cadastro, login e recuperação funcionarem.
- Administração de usuários e permissões estiver funcionando.
- RLS estiver validado.
- Os cinco módulos estiverem operacionais.
- Histórico e auditoria estiverem funcionando.
- Anexos e notificações estiverem integrados.
- Indicadores e relatórios usarem dados reais.
- Não houver perda silenciosa de alterações.
- Testes em celulares e computadores forem aprovados.
- Backup e restauração tiverem sido testados.
- Os recursos preservados do Super Tudo antigo estiverem funcionando na versão nova, ou tiverem sido retirados com justificativa e autorização.

## 21. Preferências de trabalho

- O usuário usa principalmente celular **Android**. Instruções e entregas devem ser claras e práticas.
- Trabalhar de forma incremental, sem quebrar o que já funciona.
- Priorizar a experiência mobile, mantendo excelente experiência no computador.
- O usuário pode não conseguir testar em ambientes de prévia; explicar o que foi alterado e como validar.
- Atenção especial a acessibilidade, áreas de toque e desempenho.
- Apresentar uma decisão por vez e aguardar aprovação.
- Não iniciar implementação, telas, componentes, tabelas ou funcionalidades sem autorização.

## 22. Estado atual

### Último commit confirmado

- `f7dd8f205aad4b2931b0ca4a9e0aae3fa4b9c1b1`, na branch `main`, último commit de documentação verificado antes da Etapa 1 (seção 35). Anterior de referência: `c0574df1b7db6eddfb879e50c973e266b9e26267`, que consolidou a organização única.
- Este documento não pode registrar o próprio SHA, porque o hash só existe após o commit que o grava. O commit que atualiza esta versão é informado no relatório da entrega e pode ser consultado no histórico da `main`.

### Controle de estado

- **Pesquisado:** referências de design da Apple HIG (consulta parcial, com as páginas em formato `.md`) e Material Design 3 (consulta incompleta, pois as páginas não foram verificáveis com a ferramenta usada); diagnóstico Supabase de 20/12/2026, registrado como histórico.
- **Auditado parcialmente:** Painel, lançamentos operacionais, equipamentos/temperaturas e permissões/RLS do Super Tudo antigo, além dos achados sobre Rotina, avaliações, ranking, refrigeração e agregações por setor. Os detalhes dos fluxos de lançamentos estão nas seções 29 e 30. Nenhum desses módulos foi declarado integralmente auditado. A existência de código ou de um teste isolado não comprova o funcionamento ponta a ponta.
- **Aprovado:** o planejamento dos nove pacotes, a organização única, a arquitetura modular, a diretriz de evolução do Super Tudo antigo, a regra de identidade própria e a preservação da Rotina antiga (seção 25).
- **Pendente:** as oito pendências abaixo e as pendências de classificação e auditoria das seções 24 a 26.
- **Precisa de pesquisa:** limites e tipos de anexos; mecanismos de pendências persistentes e sincronização confiável; edição de ocorrências sem alterar a recorrência inteira; atribuição em lote mantendo execuções individuais; justificativas e dispensas autorizadas; indicadores para encarregados e gerentes; relatórios automáticos futuros.
- **Não implementado:** qualquer funcionalidade, tela, componente, tabela, migração, política RLS ou configuração de infraestrutura.

### Planejamento aprovado

- **Nove pacotes de planejamento aprovados**, incluindo os ajustes acordados.
- Requisitos complementares de interação aprovados, com a regra de usar apenas os padrões que fizerem sentido para funcionalidades reais.
- Arquitetura modular aprovada, com organização única (o supermercado), sem multiempresa nem SaaS, e dados do Novo-Supertudo isolados em `novo_supertudo`.
- Auditoria preliminar de LGPD e CDC registrada como limitada à documentação.
- Diretriz permanente de evolução do Super Tudo antigo e de identidade própria do design.

### Pendências não fechadas

1. Nome do domínio do Novo-Supertudo e Redirect URLs no Supabase.
2. Limites de custo de IA para uso além dos testes.
3. Confirmação em teste do espaçamento de 4 dp entre ícone e rótulo.
4. Texto integral das diretrizes de diálogos, confirmações e exclusões do Pacote 9.
5. Validação final de acessibilidade em testes reais.
6. Escolha de framework e bibliotecas, após inspeção e validação.
7. Correspondência final da numeração dos padrões de interação excluídos.
8. Validações jurídicas e operacionais listadas na seção 16.
9. Classificação dos recursos do Super Tudo antigo ainda sem destino definido: Conferência, Estoque, Bloco de Notas, hierarquia de setores e sincronização.
10. Auditoria módulo por módulo do Super Tudo antigo: Painel, Rotina, Desempenho, Gestão e Ajustes.
11. Limites de tamanho e tipos de anexos.
12. Nova verificação do diagnóstico Supabase antes de qualquer implementação.
13. Escopo dos relatórios automáticos futuros.
14. Confirmação ou rejeição da stack proposta no documento de transferência (seção 3). Não aprovada até decisão expressa.
15. Auditoria pendente de Catálogo (duplicidades e alteração de preços), Ajustes, Transformação de produtos (encontrada no histórico de versões do antigo, sem inventário) e inventário de restauração por módulo (seções 36 a 38).

### Próximo passo

A seção 34 consolida auditoria parcial de autenticação, gestão de contas, equipamentos, histórico de configuração, segurança de cabeçalhos e cobertura dos testes. Próxima etapa: auditar cadastros e fluxos operacionais ainda não cobertos (estoque/catálogo, movimentação e recebimento, notas e avaliações), rastrear permissões por módulo e exclusão/recuperação de registros, e revisar matriz de testes e lacunas de execução real. A auditoria do sistema antigo permanece parcial; não declarar conclusão integral. As decisões dependem do usuário: nome do domínio, texto integral do Pacote 9 e validações operacionais/jurídicas. A IA deve operar obrigatoriamente a R$ 0,00, somente com modelos gratuitos e sem faturamento ou cobrança; se não houver opção gratuita, fica indisponível sem bloquear o aplicativo. A programação só começa após autorização expressa.

### Histórico de decisões

- 19/12/2026: criação do documento e registro das primeiras decisões de design e navegação.
- 19/12/2026: consolidação do planejamento de identidade, tipografia, navegação, formulários e ações.
- 20/12/2026: aprovação dos ícones (Material Symbols Outlined, opção B), tamanho e espessura, menu lateral recolhido, tablet e rótulo de 12 px.
- 20/12/2026: consolidação do planejamento completo (pacotes 1 a 8) e correções de classificação.
- 20/12/2026: Pacote 9 (hospedagem gratuita durante o desenvolvimento, IA independente de provedor com Gemini para testes, espaçamento inicial de 4 dp, diálogos, estados vazios e animações).
- 20/12/2026: atualização documental de arquitetura modular, padrões de interação e auditoria preliminar de LGPD e CDC.
- 20/12/2026: definição da organização única (o supermercado), sem arquitetura multiempresa ou SaaS, com usuários, setores e registros vinculados a ela.
- 20/12/2026: diretriz permanente de evolução do Super Tudo antigo (leitura somente como referência, classificação dos recursos, sem programação sem autorização).
- 20/12/2026: regra permanente de identidade própria e de evitar aparência de produto genérico criado por IA.
- 20/12/2026: registro da Rotina antiga como recurso a preservar e evoluir, sem substituí-la por tarefas compartilhadas.
- 20/12/2026: registro dos recursos transversais (ferramentas compartilhadas, relatórios, segurança, estabilidade e experiência por função).
- 20/12/2026: registro do diagnóstico Supabase como histórico, sem nova verificação.
- 20/12/2026: Gemini com custo obrigatório de R$0 nos testes, e requisito de funcionamento do aplicativo mesmo sem IA disponível.

## 23. Checklist da próxima etapa

- [x] Realizar a primeira auditoria parcial do Painel e registrar achados confirmados; a auditoria integral e a classificação final de todos os recursos continuam pendentes.
- [ ] Mapear integralmente os campos, estados, regras e permissões dos lançamentos operacionais aprovados para o novo menu Gestão.
- [ ] Definir o nome do domínio do Novo-Supertudo.
- [ ] Definir os limites de custo de IA para uso além dos testes.
- [ ] Conferir o texto integral do Pacote 9 para diálogos, confirmações e exclusões.
- [ ] Definir o destino de Conferência, Estoque, Bloco de Notas, hierarquia de setores e sincronização.
- [ ] Escolher framework e bibliotecas após inspeção e validação.
- [ ] Aguardar autorização expressa antes de qualquer implementação.

## 24. Auditoria do Super Tudo antigo

### Papel do repositório antigo

- Repositório: `AFSKY001/super-tudo`.
- Deve ser usado como **referência funcional**, em modo somente leitura.
- Não alterar código, testes, documentação ou dados do repositório antigo.

### Método: módulo por módulo

1. Painel.
2. Rotina.
3. Desempenho (corresponde a "Desemp." no novo aplicativo).
4. Gestão.
5. Ajustes.

Para cada módulo: conferir implementação, testes e documentação; identificar comportamentos; classificar cada recurso (Preservar, Aprimorar, Corrigir, Acrescentar ou Retirar somente com justificativa e autorização); pesquisar referências; propor melhorias; validar antes de qualquer implementação.

### Levantamento inicial (informado, não auditado integralmente)

O levantamento inicial identificou módulos e estruturas existentes, incluindo:
- Painel.
- Rotina.
- Conferência.
- Estoque.
- Desempenho.
- Gestão.
- Bloco de Notas.
- Notificações.
- Hierarquia de setores.
- Sincronização.

**Status:** este é apenas um levantamento inicial. Nenhum módulo foi auditado integralmente. A existência de código não comprova funcionamento completo. Cada item deve ser conferido em implementação, testes e documentação antes de ser classificado.

### Recursos fora dos cinco módulos principais

- **Conferência, Estoque e Bloco de Notas:** destino ainda não definido. Podem virar módulo, recurso de um módulo existente ou ser retirados, somente com justificativa e autorização. Pendência 9.
- **Notificações:** recurso compartilhado (seção 12).
- **Hierarquia de setores:** base compartilhada (seção 4 e seção 10).
- **Sincronização:** tratada na seção 14 como requisito de confiabilidade. A forma atual no Super Tudo antigo ainda precisa ser auditada.

## 25. Rotina antiga: preservação e evolução

### Diretriz

A Rotina já existe no Super Tudo antigo. **Não deve ser recriada como uma lista simples de tarefas.** Não aprovar a substituição da estrutura existente por tarefas compartilhadas.

### Capacidades identificadas (informadas no levantamento inicial, a confirmar na auditoria)

O código `routine.js` e seus testes indicam, segundo o levantamento inicial:
- Modelos reutilizáveis com várias atividades.
- Atribuições individuais de modelos aos funcionários.
- Atividades extras individuais.
- Recorrências por data única, datas específicas, diária, semanal, mensal e intervalos.
- Ocorrências independentes por funcionário e data.
- Atividades com horário limite, situação, detalhes, instruções e etapas.
- Obrigatoriedade e exigência de foto configuráveis.
- Registro de autor e horário de conclusão.
- Acompanhamento de equipe pela liderança.
- Calendário semanal e mensal.
- Indicadores de execução, pendências, atrasos e dispensas.
- Preservação do histórico ao encerrar atribuições.

### Evolução a investigar

- Pendências persistentes.
- Histórico explícito.
- Sincronização confiável.
- Proteção contra perda de conclusões e evidências.
- Edição de ocorrências sem alterar indevidamente toda a recorrência.
- Atribuição em lote mantendo execuções individuais.
- Justificativas e dispensas autorizadas.
- Melhor experiência em celular e computador.
- Indicadores mais úteis para encarregados e gerentes.

**Status:** todos os itens acima são propostas a validar. Nenhum foi aprovado para implementação.

## 26. Recursos transversais e experiência por função

### 26.1 Ferramentas compartilhadas

- Comentários vinculados aos registros, com autoria, data, hora e edição ou exclusão conforme permissão.
- Menções "@" com notificações, sem concessão automática de acesso.
- Anexos privados de fotos, PDFs e documentos, com validação e limites. **Limites de tamanho e tipos ainda a definir** (pendência 11).
- Linha do tempo e auditoria protegida.
- Pesquisa global com filtros combináveis e respeito às permissões.
- Carregamento progressivo e prevenção de duplicações.

### 26.2 Relatórios

- Grupos: operacional, setores e equipes, desempenho, gestão e histórico.
- Filtros combináveis.
- Visualizações resumo, detalhada e analítica.
- Exportação em PDF e Excel.
- Indicadores conforme o nível de acesso.
- Relatórios automáticos futuros, configuráveis e opcionais. Escopo a definir (pendência 13).

### 26.3 Segurança

- Login individual, recuperação de senha e gestão de sessões.
- RLS e autorização no servidor.
- Storage privado.
- Auditoria protegida.
- Exclusão recuperável e restauração autorizada.
- Backups e testes de restauração.
- Minimização de dados e proteção das informações enviadas à IA.

### 26.4 Estabilidade

- Paginação, carregamento progressivo e otimização.
- Proteção de formulários e rascunhos.
- Recuperação após fechamento ou falha.
- Tratamento de internet instável.
- Sincronização com confirmação real do servidor.
- Prevenção de duplicações e conflitos.
- Testes em celulares, tablets e computadores.

### 26.5 Experiência por função

- **Funcionário:** execução.
- **Encarregado:** acompanhamento da equipe.
- **Gerente:** indicadores e resultados.
- **Administrador:** usuários, cargos, setores e permissões.
- Um único aplicativo, com acesso adaptado às permissões.


## 27. Auditoria parcial do Painel e processos relacionados (20/12/2026)

**Escopo e cautela:** os itens abaixo são achados de inspeção parcial do repositório antigo, não uma auditoria integral nem aprovação de implementação. O repositório antigo permanece somente para leitura. Não transportar sua interface ou arquitetura para o Novo-Supertudo.

### 27.1 Painel: fontes e semântica dos indicadores

- O progresso diário da Rotina usa ocorrências da Rotina e estados de conclusão.
- Indicadores antigos de checklist consultam registros de execução em `S.runs` e respostas registradas. A existência de resposta não prova, por si só, que o procedimento foi concluído integralmente.
- **Decisão confirmada pelo usuário em 20/12/2026:** a Rotina é a fonte principal de execução e desempenho. Checklist serve para criar e administrar modelos incorporados à Rotina; não é processo principal de indicadores nem item independente do menu Gestão.
- Métricas antigas baseadas em `S.runs` devem ser reavaliadas e substituídas por ocorrências da Rotina quando representarem execução de atividades. Checklist poderá informar a configuração dos modelos, sem competir com a Rotina como fonte de desempenho.
- O Painel antigo contém indicadores diários e mensais, progresso, alertas, procedimentos, avaliações, visão por setor, ocorrências, temperaturas e ranking. Essa composição é referência funcional, não layout obrigatório para a versão nova.

### 27.2 Ranking e avaliações

- O ranking antigo combina médias de avaliações e pontuação de checklists; quando só uma categoria está disponível, utiliza essa categoria. A média de avaliações é convertida por fator 2,5 antes da combinação.
- Quantidades de avaliações e checklists são calculadas no código, mas não aparecem junto à pontuação exibida.
- A média geral dá peso igual à pontuação final de cada pessoa, mesmo quando o número de registros varia.
- Não transportar a fórmula sem validar escala, critérios, pesos, tamanho de amostra e equivalência entre avaliações internas e públicas.
- Avaliação anônima e desempenho objetivo devem permanecer conceitos separados. Uma avaliação anônima não deve virar automaticamente nota individual de desempenho.
- O fluxo público localizado valida token, validade do link e respostas obrigatórias em escala inteira de 1 a 4, e grava a resposta como anônima. Não foi confirmada a regra de uso único do link; isso permanece pendente de definição/verificação, não sendo possível afirmar que respostas repetidas são erro.
- Referências: `avaliacao.html`, `supabase/functions/evaluation-public/index.ts`, `supabase/functions/evaluation-links/index.ts` e lógica do Painel no `index.html` do repositório antigo.

### 27.3 Temperaturas e refrigeração

- A situação da medição de temperatura compara o valor registrado com limites configurados no equipamento quando há equipamento correspondente.
- Na ausência de equipamento correspondente, foram localizados limites padrão: congelados, ideal até −18 °C e tolerável até −12 °C; demais categorias, ideal até 5 °C e tolerável até 8 °C.
- O alerta antigo do Painel considera medições dos últimos três dias classificadas como risco; medições classificadas como atenção não entram nesse alerta.
- O cadastro e histórico de medições incluem equipamento, valor numérico, período e responsável, com consulta e ações de edição/exclusão identificadas. O fluxo completo de cadastro de equipamentos, categorias e limites ainda precisa ser rastreado.
- Ordens de refrigeração incluem tipos preventiva, corretiva e emergencial; problemas predefinidos; diagnóstico, serviço executado, situação, técnico e custo. O alerta considera ordens cuja situação preenchida seja diferente de “Liberado para uso”.
- Ainda não foi comprovado um fluxo completo de responsável pela resolução, prazo, validação de fechamento e acompanhamento. Não presumir que esses controles existam.
- Referências: `index.html`, `docs/UI-DESIGN-SYSTEM.md` e `scripts/check-ui-standards.mjs` do repositório antigo.

### 27.4 Ocorrências e agregações por setor

- A agregação antiga reúne diferentes naturezas de registros, incluindo rupturas, vencidos, avariados, perdas e alterações de preço.
- Somar naturezas distintas em uma unidade única pode ocultar diferenças de impacto operacional e financeiro.
- Para o Novo-Supertudo, os indicadores devem distinguir a natureza do evento e, quando aplicável, apresentar quantidade, valor financeiro, setor, período e responsável autorizado. Esta é uma recomendação de planejamento, não uma tela aprovada.
- O mapeamento completo de tipos, campos, fontes e fórmulas continua pendente.

### 27.5 Alertas e níveis de acesso

- Foram localizados alertas de temperatura, checklist, ordens de refrigeração e avaliações baixas.
- A inspeção parcial não confirmou, para todos os alertas, responsável, prazo, origem detalhada, ação de resolução, acompanhamento e encerramento automático.
- A documentação antiga indica experiência geral compartilhada para encarregado e conteúdo separado para funcionário. A matriz completa de leitura por cargo e por usuário não foi comprovada. Permissão de escrita não comprova permissão de leitura.
- No Novo-Supertudo, o Painel e os detalhes devem respeitar o alcance de dados individual e por módulo, com autorização efetiva no banco/RLS. Não basta ocultar elementos na interface.

### 27.6 Testes e qualidade do Painel antigo

- `scripts/check-dashboard.mjs` verifica contratos estáticos, incluindo ordem padrão dos widgets e ausência de edição livre; não comprova sozinho cálculos corretos em cenários reais, autorização, atualização dos dados ou compreensão pelo usuário.
- A evolução deve prever testes com dados conhecidos, filtros, permissões, registros corrigidos ou tardios, atualização, alertas, detalhamento, acessibilidade e responsividade.
- Mensagens de progresso sem atividades previstas e de conclusão total devem permanecer claras e não punitivas.
- Referências principais: [Painel antigo](https://github.com/AFSKY001/super-tudo/blob/main/index.html), [teste do Painel](https://github.com/AFSKY001/super-tudo/blob/main/scripts/check-dashboard.mjs), [Rotina](https://github.com/AFSKY001/super-tudo/blob/main/routine.js), [avaliação pública](https://github.com/AFSKY001/super-tudo/blob/main/supabase/functions/evaluation-public/index.ts).

### 27.7 Direção de evolução — ainda não é design aprovado

O Painel novo deve ser uma central de acompanhamento e decisão, não uma cópia da grade antiga. A proposta a validar é apresentar informação conforme a responsabilidade: execução e bloqueios para funcionário; acompanhamento de equipe e pendências para encarregado; tendências e situação dos setores para gerente; administração e controles para administrador. Cada indicador deverá explicar fonte, período, definição, atualização e acesso ao registro correspondente. Alertas relevantes devem ser explicáveis e acionáveis, sem execução automática pela IA.

**Status da auditoria:** parcial. Permanecem pendentes a inspeção integral do Painel, o rastreamento completo dos formulários e fluxos, a matriz de leitura/RLS, os cálculos com cenários de teste e a classificação final Preservar/Aprimorar/Corrigir/Acrescentar/Retirar.

## 28. Estrutura aprovada do menu Gestão (20/12/2026)

O menu **Gestão** deverá conter somente:

1. **Lançamentos**
   - Temperaturas
   - Perdas
   - Vencidos
   - Avariados
   - Recebimento de frios
   - Pedidos para compras
   - Movimentação
2. **Rotina**
3. **Avaliações**
4. **Equipe**

- Não acrescentar outros módulos ao menu Gestão sem aprovação do usuário.
- Checklist não será uma opção independente no menu Gestão. Sua administração deve estar relacionada à criação e manutenção dos modelos utilizados pela Rotina; o local exato dessa função ainda será definido.
- Esta estrutura é requisito aprovado para o planejamento e não autoriza programação ou alteração de código.


## 29. Auditoria parcial dos lançamentos operacionais e permissões (20/12/2026)

### 29.1 Princípio de autorização identificado no sistema antigo

- Foi localizada uma separação explícita entre permissões de leitura e de gravação: `can_read_kind` e `can_write_kind`.
- A policy de leitura de `app_records` verifica organização e permissão específica do tipo de registro. A sincronização incremental também consulta as regras de leitura.
- Uma migração posterior reforça o escopo por organização nas policies de leitura, inserção e atualização. O sistema antigo evoluiu de uma seleção de organização atual para funções que recebem `org_id` explicitamente e verificam associação ativa.
- Há regras específicas para leitura de equipe, setores, cargos, modelos de checklist, equipamentos e Rotina. Algumas permissões de leitura são diferentes das permissões de escrita.
- Foram encontradas exceções hierárquicas: a liderança pode consultar membros da equipe conforme vínculo e permissões; o funcionário pode consultar seu próprio perfil e, em migração posterior, o perfil de sua liderança direta.
- O código antigo contém estrutura multi-organização. **Não transportar essa arquitetura para o Novo-Supertudo**, cuja decisão aprovada é uma única organização (o supermercado). O princípio aproveitável é a autorização no banco por registro, módulo e alcance individual, separando leitura de gravação.
- A matriz final do sistema antigo ainda não está completamente mapeada. As funções e migrations demonstram regras programadas, mas não comprovam por si só a configuração efetiva de cada usuário ou todos os caminhos de consulta.
- Referências: [permissões de leitura](https://github.com/AFSKY001/super-tudo/blob/main/supabase/migrations/20261117122613_sync_read_permissions.sql), [escopo por organização e RLS](https://github.com/AFSKY001/super-tudo/blob/main/supabase/migrations/20261124203938_multi_org_membership_scoped_rls.sql), [permissões da Rotina](https://github.com/AFSKY001/super-tudo/blob/main/supabase/migrations/20261130211833_routine_hierarchical_visibility_and_marking.sql), [visibilidade hierárquica](https://github.com/AFSKY001/super-tudo/blob/main/supabase/migrations/20261203095747_allow_employee_read_direct_team_leader_profile.sql).

### 29.2 Equipamentos e temperaturas

- O cadastro de equipamento contém, no mínimo, nome, número/identificação, categoria, limite ideal e limite tolerável. O teste de persistência usa um freezer com limites −18 °C e −12 °C.
- O sistema exige que o limite tolerável seja estritamente maior que o ideal e valida isso antes de alterar o estado salvo.
- O teste de persistência cobre criação, edição e exclusão com sucesso, cancelamento de exclusão e rollback local quando a gravação falha. Isso é evidência de cenários automatizados para o handler, não prova de testes reais com o Supabase ou dispositivos.
- Um novo lançamento de temperatura exige equipamento cadastrado e temperatura numérica finita. O teste de contrato confirma que a validação ocorre antes da criação do registro.
- O histórico permite edição de medições existentes; a validação de equipamento existente se aplica à criação, não bloqueando edição de registros históricos não vinculados.
- A tela tem resumo próprio filtrado por data, equipamento e pesquisa, com quantidade de medições e equipamentos medidos.
- **Classificação preliminar:** Preservar o cadastro e histórico; Aprimorar a clareza dos limites, a experiência de lançamento e o acompanhamento; Corrigir ou acrescentar alertas e encaminhamento de medições em atenção/risco conforme regras a definir. A classificação final depende do fluxo integral e de testes.
- Referências: [teste de persistência de equipamentos](https://github.com/AFSKY001/super-tudo/blob/main/scripts/test-equipment-persistence.mjs), [contratos de temperatura e equipamento](https://github.com/AFSKY001/super-tudo/blob/main/scripts/check-ui-standards.mjs), [documentação de formulários](https://github.com/AFSKY001/super-tudo/blob/main/docs/UI-DESIGN-SYSTEM.md).

### 29.3 Inventário de lançamentos e indicadores identificados

Os testes e a documentação do sistema antigo identificam os seguintes tipos de lançamentos e resumos próprios:

- **Perdas e desperdício:** indicadores de quantidade e valor.
- **Vencidos e avariados:** históricos separados em com troca e sem troca; resumos de custo total, unidades e ocorrências. Há histórico de produto que reúne códigos repetidos entre vencidos e avariados e identifica registros sem código.
- **Recebimento de frios:** resumo com quantidade do mês atual, quantidade do mês anterior e variação; mantém histórico e fluxo de novo recebimento.
- **Pedidos para compras:** resumo de pedidos registrados, produtos solicitados e pedidos em aberto.
- **Movimentação:** separa entrada de produtos e alteração de preço; possui listas importadas, itens nas listas e motivos pendentes. Entrega de etiquetas aparece como ação adicional no fluxo antigo.
- O sistema antigo também contém outras categorias, como transformação, requisição de fitas, achados e perdidos, ordens de refrigeração, entregas, vendas por caixa, identificação de lotes, produtos sem venda, rupturas e etiquetas. **A existência dessas telas não autoriza adicioná-las ao menu Gestão novo.** O menu aprovado na seção 28 é a lista fechada; recursos fora dela só podem ser incluídos após aprovação expressa.
- Os resumos específicos usam dados salvos e evitam números artificiais quando não há registros. Testes de contrato confirmam a presença dos indicadores e alguns cenários de execução para histórico de listas/produtos.
- **Limitação:** a inspeção atual confirmou categorias e semântica de indicadores, mas ainda não mapeou integralmente campos obrigatórios, estados, anexos, regras de aprovação, relações entre registros, fórmulas financeiras, importação e correção/exclusão de cada lançamento.
- **Classificação preliminar:** Preservar a separação por natureza e os indicadores coerentes com cada processo; Aprimorar consistência, filtros, histórico e rastreabilidade; Corrigir cálculos e fluxos somente após validação com casos reais. Não retirar funções sem justificativa e aprovação.
- Referências: [consistência dos lançamentos](https://github.com/AFSKY001/super-tudo/blob/main/scripts/check-launch-consistency.mjs), [testes de layout e indicadores](https://github.com/AFSKY001/super-tudo/blob/main/scripts/check-movement-layout.mjs), [resumos do histórico](https://github.com/AFSKY001/super-tudo/blob/main/scripts/test-launch-history-summaries.mjs), [documentação dos lançamentos](https://github.com/AFSKY001/super-tudo/blob/main/docs/UI-DESIGN-SYSTEM.md).

### 29.4 Implicações para o Novo-Supertudo

- Manter o menu Gestão exatamente como aprovado na seção 28; esta auditoria não altera a decisão.
- Os sete lançamentos devem possuir modelos de dados, validações, histórico e indicadores coerentes com sua natureza, sem forçar todos a um formulário genérico.
- Indicadores devem distinguir quantidade, valor, unidade de medida, período e status, sem somar eventos diferentes como se fossem equivalentes.
- Separar autorização de leitura, criação, edição, exclusão, administração e alcance dos registros. Um usuário pode precisar lançar temperatura sem receber acesso amplo a todos os cadastros ou dados de outros setores.
- O alcance individual e por módulo aprovado para o Novo-Supertudo deve ser aplicado no banco, respeitando a organização única e os ajustes individuais de permissão.
- Nenhuma dessas conclusões autoriza implementação. A auditoria funcional completa permanece pendente.

**Status:** levantamento parcial confirmado em código, testes e documentação. Não foram executados testes no Supabase antigo, não foi inspecionada a configuração ao vivo de permissões e não foram alterados arquivos ou dados do repositório antigo.


## 30. Auditoria parcial aprofundada dos lançamentos (20/12/2026)

**Fonte inspecionada:** `index.html` da branch `main` do repositório antigo, especialmente os fluxos `launchMonthlyLossHTML`, `launchFunctionSummary`, `newFrios`, `frResumo`, `rChRec`, `rPdc`, `pdcAddItem`, `pdcSend`, `pdcRecalc`, `pdcSaveAt`, `rMov`, `movImport`, `movCommitImport` e `movClassifyItem`. Código antigo permanece somente leitura.

### 30.1 Perdas

- O cálculo `pdiCalc` agrupa registros por mês e, opcionalmente, setor; soma valor total e quantidade, compara com mês anterior, agrega por motivo e produto e gera evolução mensal.
- O painel analítico apresenta motivos, participação percentual no custo, Pareto, produtos com maior custo, comparação por setor e evolução por mês.
- A tela específica também separa período e setor, e permite detalhar registros por motivo. A consulta de detalhe é limitada a 50 registros exibidos, com aviso quando há mais.
- O campo de valor total é calculado pelo valor total informado (`vt`) e o modelo comum também contém quantidade e valor unitário. A fórmula e a validação de consistência entre quantidade, valor unitário e total precisam ser verificadas no formulário e nos testes antes de serem adotadas.
- O resumo geral usa dados mensais e, quando aplicável, exibe custo estimado/registrado, unidades e quantidade de registros.
- **Risco a validar:** os dados agregados dependem de valores corretos e da consistência de setor/motivo. Registros sem setor ou motivo podem ser agrupados como não informado/sem motivo, reduzindo a precisão da análise.
- **Direção preliminar:** preservar análise financeira e operacional separadas por período, setor, motivo e produto; aprimorar validação dos valores, rastreabilidade e filtros; não somar custos com quantidades como se fossem a mesma unidade.

### 30.2 Vencidos e avariados

- Existem quatro fluxos distintos: vencidos com troca (`vtc`), vencidos sem troca (`vsc`), avariados com troca (`atc`) e avariados sem troca (`asc`).
- O resumo analítico calcula unidades, custo total e número de ocorrências; separa por mês, setor e motivo; permite detalhar registros por motivo e lista produtos com maior custo, além de evolução mensal e distribuição por setor.
- O custo é somado a partir do campo de valor total (`vt`); unidades a partir de `q`. O resumo não demonstra sozinho se a troca foi efetivamente concluída ou se houve crédito/abatimento confirmado pelo fornecedor.
- O histórico de produto também possui teste para agrupar códigos repetidos entre vencidos e avariados e apontar registros sem código. É preciso evitar que essa consolidação esconda a natureza original do evento.
- **Risco a validar:** distinguir valor bruto do produto, valor recuperado por troca/crédito e perda líquida. Não tratar “com troca” como recuperação financeira confirmada sem evidência do recebimento/compensação.
- **Direção preliminar:** preservar os quatro tipos e a análise por setor/motivo/produto; aprimorar rastreamento do processo de troca (solicitada, aceita, coletada/devolvida, crédito ou reposição recebida, concluída/negada), sem presumir que esses estados já existam no sistema antigo.

### 30.3 Recebimento de frios

- O comando de novo recebimento cria uma ocorrência a partir de um modelo de conferência de recebimento de frios (`ensureChilledReceivingChecklist`). Se o modelo não for encontrado, o fluxo interrompe e informa que o checklist não foi localizado.
- A ocorrência recebe data, hora, identificador, referência ao modelo, tipo de registro de recebimento e estado inicial de nova conferência. A conferência é realizada por meio da estrutura de execução de checklist existente no sistema antigo.
- O histórico lista empresa/fornecedor, descrição, data e hora; permite abrir o recebimento para consulta/edição. O resumo atual compara apenas a quantidade de recebimentos registrados no mês atual com o mês anterior e a variação percentual.
- **Limitação:** a métrica de quantidade de recebimentos não informa, por si só, volume de caixas/unidades, itens conferidos, divergências, temperatura, validade, lote, fornecedor com maior incidência ou tempo de conferência. Esses detalhes dependem do conteúdo do modelo e da execução, ainda não auditados integralmente.
- **Direção preliminar:** preservar a conferência guiada e o histórico; aprimorar indicadores para refletir itens/quantidades, divergências e qualidade do recebimento, se os dados forem coletados e autorizados. Não substituir a conferência por um simples botão “recebido”.

### 30.4 Pedidos para compras

- O formulário permite selecionar o repositor solicitante, adicionar vários produtos, quantidade, unidade e observação opcional. Exige pelo menos um produto e um solicitante válido antes de salvar.
- Cada pedido recebe número sequencial derivado da quantidade atual de pedidos, solicitante, autor, setor, data/hora, status inicial “Pendente” e lista de itens. Cada item guarda campos para situação de atendimento, quantidade comprada, motivo e comprador.
- O comprador pode registrar por item situações de atendimento, quantidade comprada e motivo. O status geral é recalculado a partir dos itens, distinguindo pendente, em andamento, parcialmente atendido e atendido. O fluxo também cria uma conferência vinculada ao pedido.
- Há ação para abrir a conferência associada e ação de encerramento do pedido. O encerramento é permitido ao autor, ao solicitante ou a perfil com acesso completo, conforme regra da interface observada.
- A tela filtra os pedidos para o comprador ou para o solicitante/autor correspondente; o resumo apresenta pedidos registrados, produtos solicitados e pedidos em aberto.
- **Riscos a validar:** o número sequencial calculado por quantidade atual pode não ser seguro diante de exclusões ou criação simultânea; validar geração de número no servidor. Também é necessário confirmar se o status “atendido” exige quantidades compradas e se o encerramento pode ocorrer com itens pendentes.
- O fluxo local chama `save()` após inserir pedido e criar conferência; a confirmação efetiva e o rollback em falha precisam ser validados no caminho de sincronização, não apenas na interface.
- **Direção preliminar:** preservar solicitação multi-item, vínculo entre solicitante e compras, atendimento por item e conferência; aprimorar estados, trilha de mudanças, prevenção de duplicidade, justificativa de atendimento parcial/negado e confirmação transacional.

### 30.5 Movimentação

- A tela importa arquivos CSV, XLSX e XLS. O mapeamento de colunas reconhece código, descrição, código de barras/EAN, embalagem, preço de venda, motivo e loja.
- Linhas sem código são rejeitadas e reportadas; linhas válidas são classificadas em três filas: entrada de produto, alteração de preço ou motivo desconhecido para classificação posterior.
- A importação gera assinatura estável para detectar listas já importadas e pergunta ao usuário antes de importar novamente.
- Entradas e alterações de preço geram listas vinculadas ao fluxo de conferência. Linhas com motivo desconhecido permanecem em fila pendente para classificação manual. O histórico separa entrada de produtos e alteração de preço.
- A confirmação de importação é seguida de criação dos registros e chamada de persistência. Se `save()` falhar, o código restaura snapshots de `movB` e `conf`, informa que nenhuma movimentação foi alterada e atualiza a tela. Isso é uma proteção local relevante; ainda falta verificar a transação no servidor e a recuperação após falha de rede.
- A ação adicional de entrega de etiquetas usa formulário próprio e histórico relacionado. A regra de entrega e sua relação com alterações de preço precisa de rastreamento adicional.
- **Riscos a validar:** duplicidade de importação, arquivo parcialmente inválido, colunas ausentes ou nomes diferentes, classificação incorreta de motivo, listas grandes, conflito entre usuários e rastreabilidade da origem/arquivo.
- **Direção preliminar:** preservar importação, detecção de duplicidade, classificação pendente e conferência; aprimorar pré-visualização antes de confirmar, relatório de linhas aceitas/rejeitadas, validação de colunas e proteção contra repetição/conflito.

### 30.6 Classificação preliminar consolidada

| Processo | Preservar | Aprimorar / validar |
|---|---|---|
| Perdas | Custo, quantidade, motivo, setor, produto e evolução | Consistência dos valores, dados incompletos e impacto líquido |
| Vencidos/avariados | Quatro categorias, histórico e análise por motivo/setor | Troca efetiva, crédito/reposição e perda líquida |
| Recebimento de frios | Conferência guiada, histórico e vínculo com modelo | Itens, volumes, divergências, qualidade e tempo |
| Pedidos para compras | Pedido multi-item, solicitante, atendimento por item e conferência | Numeração, concorrência, estados, encerramento e confirmação |
| Movimentação | Importação, classificação, histórico e detecção de duplicidade | Prévia, validação, arquivo parcial, conflito e rastreabilidade |

A classificação é preliminar e não autoriza retirar funções nem iniciar implementação.

**Status:** aprofundamento parcial concluído com leitura de código e testes de contrato/execução disponíveis. Ainda faltam os esquemas completos dos formulários, todos os handlers de edição/exclusão, persistência remota e sincronização, cenários concorrentes e validação ponta a ponta. Nenhuma alteração foi feita no repositório antigo, código do Novo-Supertudo, banco, Supabase ou Cloudflare.


## 31. Auditoria consolidada de sincronização, RLS, avaliações e recebimento (20/12/2026)

**Fontes inspecionadas:** `docs/SYNC-RELIABILITY-TEST-PLAN.md`, `index.html`, `routine.js`, migrations de sincronização/RLS e avaliação pública, Edge Functions `evaluation-public` e `evaluation-links`, e scripts de teste/contrato. Repositório antigo somente leitura.

### 31.1 Persistência local e sincronização

- O estado operacional permanece em `localStorage`; a fila de sincronização é armazenada separadamente por identidade e organização na chave `st_cloud_sync_v1:<org>:<user>`.
- Alterações são detectadas comparando o estado atual com uma linha de base e enfileiradas por `module|record_id`. Cada operação recebe `client_id`, módulo, registro, tipo, revisão-base, conteúdo e indicação de exclusão.
- A gravação usa `sync_push(p_ops, p_org_id)`; a leitura usa `sync_pull(p_since, p_org_id)`. As RPCs explícitas validam associação ativa na organização indicada e verificam permissão de leitura/gravação por tipo de registro.
- A gravação usa revisão-base para detectar conflito. A resposta pode conter revisão e snapshot remoto; o cliente preserva a operação local em conflito e oferece resolução humana, em vez de substituir silenciosamente os dados.
- O cliente valida a identidade da fila, bloqueia sincronização se o armazenamento local falhar, preserva a última fila gravada, interrompe o envio e exige recuperação/recarregamento após falha. O código também protege contra troca de usuário durante uma operação assíncrona usando geração/identidade.
- A exclusão é representada por tombstone no servidor; o pull retorna `deleted_at` e dados nulos para registros excluídos.
- A migration `20261123165349_serialize_sync_push_per_org.sql` adiciona advisory lock transacional por organização para serializar o processamento da fila e fechar a corrida de idempotência/primeira gravação dentro da mesma organização.
- **Limitação de escala confirmada:** o cliente ainda chama `sync_pull` com `p_since: null`, buscando snapshot completo em cada atualização. A RPC agrega os registros em um único JSON e não tem paginação explícita. O cursor incremental existe na função SQL, mas não é usado pelo cliente. Não ativar cursor sem watermark do servidor, avanço atômico, paginação, tombstones, troca de identidade e reconciliação após mudança de permissões.
- O JavaScript de sincronização está embutido/ofuscado no `index.html`; o próprio plano de confiabilidade recomenda recuperar a fonte legível ou reconstruir o módulo antes de mudanças estruturais.
- **Testes existentes:** `check-sync-contract.mjs` verifica contratos estruturais e sintaxe; `test-sync-persistence.mjs` contém harnesses isolados para falha de armazenamento, JSON inválido, isolamento de identidade, recuperação, bloqueio de envio e rollback de ações da Rotina. O plano lista nove testes E2E necessários com dois aparelhos/usuários, rede offline, conflitos, resposta perdida, sessão expirada, revogação de permissão e carga.
- **Limite de validação desta etapa:** os scripts foram inspecionados, não executados nesta auditoria. Harnesses isolados e verificações estáticas não equivalem a E2E; não houve teste com aparelhos reais, JWTs independentes ou falha real de rede. Não declarar sincronização integralmente validada.
- **Direção para o Novo-Supertudo:** preservar fila durável, isolamento por identidade, idempotência, revisões, tombstones, recuperação e resolução explícita de conflitos; aprimorar legibilidade, observabilidade, pull incremental paginado, controle de concorrência e testes automatizados reais.

### 31.2 RLS e alcance de dados no sistema antigo

- As RPCs multi-organização mais recentes usam `p_org_id` explícito e validam associação ativa; não dependem do helper legado `current_org_id()` para selecionar a organização da sincronização.
- `can_read_kind_for_org` e `can_write_kind_for_org` separam leitura e gravação. As regras variam por tipo de registro: lançamentos comuns, configurações, equipe, equipamentos, Rotina, pedidos e conferências têm exceções próprias.
- Administradores e gerentes possuem leitura ampla de registros operacionais dentro da organização antiga; tipos `cfg:` têm restrições específicas. Leitura de equipe subordinada depende de vínculo e permissão de liderança. Pedidos/conferências têm exceções de papel e permissão. A leitura de equipamentos/temperaturas possui regra própria.
- A RLS de `app_records` aplica associação ativa e `can_read_kind_for_org`; a gravação verifica permissão de escrita e autor da alteração. `app_records` e `sync_ops` não são concedidas diretamente ao cliente autenticado na arquitetura descrita; sincronização ocorre pelas RPCs.
- Helpers legados `current_org_id()`, `has_perm()`, `can_read_kind()` e `can_write_kind()` não devem ser reutilizados como autoridade de organização em arquitetura multiempresa porque dependem de seleção implícita da organização. As RPCs explícitas são o padrão mais seguro observado.
- Há regras de papéis legados que precisam ser reconciliadas com a constraint de papéis; o plano histórico já apontou referências a `subgerente` e `supervisor` que podem não corresponder aos papéis aceitos pela tabela. Não presumir que todo ramo de código seja alcançável.
- **Limite:** esta auditoria lê migrations e documentação histórica; não consulta o catálogo atual do banco, não testa JWTs e não confirma que todas as migrations do repositório foram aplicadas no ambiente atual. A matriz de permissões por registro/usuário permanece incompleta.
- **Direção para o Novo-Supertudo:** preservar a separação leitura/escrita e RLS obrigatória; aplicar escopo individual e por módulo conforme requisito já aprovado, não copiar multiempresa nem regras amplas por cargo do sistema antigo; testar usuário, papel, permissão, setor, vínculo, registro e tentativa de acesso direto/indireto.

### 31.3 Avaliações públicas e internas

- A criação de link público exige usuário autenticado e perfil admin/gerente (ou master global), organização ativa, tipo/nome/grupo válidos, 1 a 80 perguntas com enunciado e pelo menos um alvo (pessoa, setor ou nome). O token é aleatório de 32 bytes representado em hexadecimal (64 caracteres); o link possui validade configurável de 1 a 365 dias e pode ser revogado.
- A consulta pública verifica token, status ativo e expiração. O envio exige resposta inteira de 1 a 4 para todas as perguntas e limita observação a 1.500 caracteres. O registro é inserido com `anonymous: true`, `created_by: null` e `updated_by: null`; não há campo de identidade do respondente no formulário público.
- O registro, entretanto, conserva o alvo da avaliação (pessoa/setor/nome), grupo avaliador e ID do link. Assim, anonimato significa não identificar o respondente no registro, não que o objeto avaliado ou o contexto sejam anônimos.
- **Risco confirmado no código:** o endpoint público não marca o link como consumido, não limita o número de respostas por link e não apresenta mecanismo explícito de rate limit/antiabuso. O mesmo link ativo pode receber múltiplas respostas até expirar ou ser revogado. Isso pode ser intencional em pesquisas coletivas, mas precisa de regra explícita, proteção contra spam e monitoramento. Não converter em link de uso único sem decisão de produto.
- O endpoint usa CORS `*`; avaliar restrição de origem quando compatível com compartilhamento externo, sem tratar CORS como mecanismo de autenticação. A segurança do token, expiração, revogação e validação do payload continuam essenciais.
- O ranking legado ainda combina média de avaliação individual (escala 1–4 convertida para 0–10) com média de pontuação de checklist e dá peso igual às categorias disponíveis. Quantidades de avaliações e checklists são calculadas, mas não aparecem no resumo individual. Isso não comprova comparabilidade nem confiabilidade estatística.
- **Decisão já aprovada para o Novo-Supertudo:** Rotina é a fonte principal de execução/desempenho; Checklist é somente administração de modelos incorporados à Rotina. Portanto, não reutilizar pontuação de execução de checklist no ranking de desempenho. Separar opinião/avaliação, desempenho objetivo da Rotina e eventual ranking, com critérios, período, amostra e confiabilidade visíveis.
- **Testes existentes:** contratos de acessibilidade pública (idioma, tema, movimento reduzido, foco, responsividade, alvo de toque, anúncios de erro/sucesso, anonimato declarado, respostas obrigatórias, bloqueio de duplo envio e retry) e teste de agregação indexada de avaliações por pessoa/período. São verificações de código/harness, não validação de anonimato ponta a ponta nem estudo com respondentes. Os scripts não foram executados nesta etapa.

### 31.4 Recebimento de frios — validação adicional

- O recebimento usa modelo reservado de conferência `rec`, protegido contra exclusão pela interface. A aplicação restaura o modelo padrão se o modelo persistido estiver ausente, vazio ou inválido e preserva uma personalização válida. O fluxo também valida o modelo ao abrir/criar recebimento e ao aplicar sincronização remota.
- O histórico abre ocorrências de recebimento e permite consulta/edição; o resumo mensal compara somente número de recebimentos registrados no mês atual e no anterior.
- O teste `check-chilled-receiving-summary.mjs` contém cenários isolados para contagem mensal, variação, estado sem base anterior, integridade do modelo reservado e tolerância a provedor opcional de pontuação. Foi inspecionado, não executado.
- **Limitação funcional:** o resumo não mede quantidade de itens/caixas, divergências, rejeições, temperaturas, lotes/validade ou duração. A existência de um modelo guiado não comprova que todos esses campos sejam obrigatórios ou coletados.
- **Direção:** preservar modelo reservado, restauração segura, histórico e conferência; aprimorar métricas de qualidade do recebimento e rastreabilidade somente depois de auditar os itens reais do modelo e os dados que os funcionários conseguem lançar.

### 31.5 Matriz de decisão preliminar

| Área | Preservar | Corrigir / aprimorar / validar |
|---|---|---|
| Sincronização | Fila durável, isolamento por usuário, revisão-base, idempotência, tombstones e conflito explícito | Pull completo sem paginação, código ofuscado, falta de E2E em aparelhos reais |
| Segurança de dados | RPCs com organização explícita, RLS, leitura separada de escrita | Matriz incompleta, testar alcance individual, alinhar papéis e políticas |
| Avaliações | Links aleatórios, expiração, revogação, respostas obrigatórias e ausência de identidade do respondente | Múltiplos envios sem limite/rate limit, anonimato explicado, ranking sem amostra visível |
| Recebimento de frios | Modelo reservado recuperável, conferência e histórico | Indicadores superficiais; auditar modelo e qualidade/volume do recebimento |

**Status:** bloco amplo de leitura de código, migrations, Edge Functions e scripts concluído parcialmente. Os testes foram inspecionados, mas não executados; não houve consulta nem alteração do banco, Supabase ou Cloudflare nesta etapa. Não foi alterado o repositório antigo nem o código do Novo-Supertudo. A auditoria geral permanece parcial.


## 32. Auditoria parcial de equipe, avaliações internas, configurações e refrigeração (20/12/2026)

**Fontes inspecionadas:** `index.html`, scripts de contrato/persistência de equipe e setores, migrations de sincronização de equipe, avatar privado, histórico de configurações e agendamentos, Edge Function `config-history`, além dos fluxos de avaliação interna. Código antigo somente leitura.

### 32.1 Equipe, cargos e hierarquia

- O cadastro antigo mantém funções/cargos em catálogo editável e permite adicionar, renomear e excluir funções. A renomeação propaga a nova designação aos registros de funcionários; a exclusão limpa a referência de cargo. Os testes isolados cobrem rollback quando `save()` falha e cancelamento da exclusão.
- Setores usam IDs estáveis, nome e `parentId`, permitindo subsetores. A hierarquia pode ser criada, renomeada e excluída; não permite excluir setor principal com subsetores nem setor ainda referenciado por pessoas ou modelos da Rotina. A renomeação migra responsabilidades legadas para IDs estáveis. Testes cobrem sucesso, rollback e bloqueios de exclusão.
- Uma pessoa pode ter múltiplas responsabilidades setoriais (`sectorIds`). O primeiro setor permanece sincronizado com campo legado para compatibilidade. Relatórios e filtros consideram múltiplos setores e caminho hierárquico; uma pessoa pode aparecer em mais de um setor, portanto comparações de pessoas por setor não são somas exclusivas de atividades.
- O encarregado visualiza apenas pessoas vinculadas a ele por `lead` ou `owner_team_member_id`; no modo de liderança a interface restringe a tela à lista de pessoas, sem abas de cargos/setores. O cadastro de equipe do encarregado é limitado a repositores e não permite conceder privilégios de administrador, liderança ou permissões adicionais.
- A migration antiga de sincronização também impõe validações no servidor para criação/edição de registros de equipe pelo encarregado, verificando vínculo, autoria, cargo e campos privilegiados. Isso é mais forte do que apenas esconder controles na interface.
- **Limite:** `teamCanView` e `teamCanEdit` na interface antiga usam o mesmo predicado de escopo para o encarregado; não demonstram granularidade de leitura versus edição por campo. As regras reais da RPC/migrations precisam ser lidas junto com as permissões. O modelo do Novo-Supertudo já exige alcance individual e por módulo independente do CRUD, aplicado por RLS.
- **Direção preliminar:** preservar hierarquia, múltiplos setores, IDs estáveis e vínculo explícito de liderança; aprimorar separação entre cargo, função, setor, liderança, permissão CRUD e alcance dos registros. Não copiar a limitação de uma pessoa a um único setor nem tornar liderança sinônimo de acesso geral.

### 32.2 Avaliações internas e clima

- Avaliação individual guarda pessoa avaliada, data, perguntas/respostas, observações e autoria local. A escala observada é de 1 a 4; o fluxo permite salvar com perguntas sem resposta após confirmação explícita.
- Avaliação de responsável guarda setor, nome do responsável, data, perguntas/respostas e observações. Também permite salvar respostas incompletas após confirmação. O histórico apresenta média e detalhes; exclusão exige confirmação e gera tombstone.
- Pesquisa de clima guarda setor, data, perguntas, respostas e observações. Perguntas podem vir de tipos predefinidos ou ser digitadas no formulário. O salvamento também permite respostas incompletas após confirmação.
- O resumo de clima agrupa por setor e pergunta, calcula média e apresenta quantidade de pesquisas/respostas. O cálculo geral agrega cada resposta individual, e não a média simples de cada pesquisa. Isso dá maior peso às pesquisas com mais respostas; a regra deve ser explicitada e decidida no novo produto. O resumo não apresenta intervalo de confiança, distribuição das notas nem taxa de participação/quantidade de pessoas elegíveis.
- O resumo de avaliações de responsáveis separa grupos de avaliadores e mostra quantidade de avaliações e respostas, evitando misturar diretamente subordinados e outros encarregados. O texto informa que respostas externas não identificam participantes, mas o fluxo interno tem autoria/registro operacional e não deve ser confundido com avaliação pública anônima.
- O ranking individual antigo mistura avaliações individuais e pontuação de checklist. A tela mostra contagens de avaliação e checklist, mas a fórmula não garante amostra comparável; não transportar esse ranking como indicador de desempenho. A decisão aprovada permanece: desempenho objetivo vem da Rotina; opinião/avaliação fica separada; ranking só com critérios comparáveis e amostra transparente.
- **Direção preliminar:** preservar avaliações individual, de responsável e clima, histórico e segmentação por grupo; aprimorar completude configurável, anonimato/privacidade conforme tipo, denominador, participação, distribuição, amostra, critérios e separação de opinião versus desempenho. Não presumir que todas as pesquisas devam exigir resposta completa nem que devam ser anônimas; são regras de produto a definir.

### 32.3 Configurações, histórico e mudanças programadas

- O menu antigo separa Conta, Preferências, Notificações, Ajuda, Administração e Sistema. Preferências de aparência/movimento são locais ao aparelho. Há gestão de acessos/logins, distribuição de notificações, diagnóstico, histórico de atualizações, relatórios de erros, histórico de configurações e mudanças programadas.
- O histórico de configurações captura revisões de registros `cfg:*` por trigger no banco. A migration tenta reconstruir revisões anteriores a partir de snapshots do `audit_log`; quando não há snapshot, cria baseline da configuração atual. Portanto, o histórico anterior ao baseline não é necessariamente completo.
- A tabela de histórico é imutável para usuários comuns (sem grants diretos a anon/authenticated; acesso via Edge Function). Guarda organização, módulo, registro, tipo, revisão, conteúdo, exclusão, datas efetiva/registro, autor e origem (`audit_backfill`, `baseline`, `live`).
- Mudanças programadas guardam configuração futura, revisão-base, data efetiva, autor e estados pendente/aplicando/aplicada/conflito/cancelada. A configuração atual não muda até a data efetiva. Índice único impede mais de uma mudança pendente para o mesmo registro. A aplicação usa transação, bloqueio `FOR UPDATE SKIP LOCKED`, lote de até 50 e compara revisão-base; se houve alteração concorrente, marca conflito em vez de sobrescrever.
- A Edge Function valida token de sessão, associação ativa à organização e papel. Admin/gerente podem consultar/criar/cancelar agendamentos e consultar histórico; qualquer membro ativo pode solicitar aplicação de itens vencidos. O acesso a tabelas é mediado por função com service role no backend, sem grants diretos ao cliente.
- **Risco/limite:** o endpoint consulta histórico com limite de 200 e lista agendamentos com limite de 100, sem paginação visível no código inspecionado. CORS `*` não substitui autenticação; avaliar política de origem e proteção contra abuso. Não foi comprovada a execução do agendador no ambiente real, nem o estado das migrations aplicadas.
- **Direção preliminar:** preservar histórico imutável, revisão-base, baseline explícito, agendamento, cancelamento e conflito; aprimorar paginação, explicação de histórico incompleto, autoria legível, escopo por usuário/módulo e testes do agendador. A necessidade de agendamento de qualquer configuração no novo produto deve ser avaliada por caso de uso, não copiada automaticamente.

### 32.4 Foto de perfil e arquivos privados

- O antigo oferece avatares empacotados, iniciais ou foto pessoal. A foto é centralizada em 128×128, convertida para WebP e comprimida até 100 KiB.
- A migration define bucket privado `profile-avatars`, com MIME WebP e limite de 100 KiB. O caminho é determinístico por usuário (`<uid>/avatar.webp`); o usuário pode criar, substituir e remover apenas o próprio arquivo. Leitura própria é permitida e leitura de terceiros depende de `private.can_view_profile` (mesma regra de visibilidade do perfil).
- A atualização da foto salva metadados no perfil e usa URL de objeto local para exibição; fotos antigas são removidas depois da troca quando possível. Falha na remoção antiga gera aviso no console, não falha a atualização já concluída.
- **Direção:** preservar armazenamento privado, validação/conversão e escopo por usuário; ampliar para anexos de registros conforme requisito aprovado, sempre com acesso herdado do registro, validação de conteúdo/tamanho, política de retenção e auditoria.

### 32.5 Refrigeração e ordem de serviço

- O catálogo antigo possui tipo de manutenção (Preventiva, Corretiva, Emergencial), setor, equipamento, patrimônio, problema (não gela, gela pouco, não liga, vazamento, problema elétrico, ruído, excesso de gelo, outro), diagnóstico, serviço executado, situação (liberado, funcionamento parcial, aguardando peça, novo reparo, interditado), técnico e valor total da O.S.
- O formulário genérico do lançamento permite edição e exclusão pelo histórico compartilhado; a exclusão exige confirmação e grava tombstone antes de persistir. O teste de ações de histórico confirma que cancelar não altera registros e confirmar remove somente o selecionado, com tombstone e persistência na ordem esperada.
- Não foi encontrado fluxo completo de manutenção com estados de atribuição, prazo, aprovação de orçamento, peças, visitas, validação pós-reparo e fechamento técnico. Os campos do registro descrevem a ocorrência/serviço, mas não comprovam ciclo de vida operacional completo.
- **Direção:** preservar tipos, equipamento/patrimônio, problema, diagnóstico, serviço, técnico, situação e custo; aprimorar ciclo de vida com responsável, prazo, peças, histórico de intervenções, indisponibilidade do equipamento, validação de retorno ao uso e custos/fornecedores, caso aprovados. Não tratar um registro com situação preenchida como ordem de serviço integralmente gerenciada.

### 32.6 Testes observados e limites

- `check-sector-hierarchy.mjs` valida contratos de UI, filtros, relatórios e responsabilidades múltiplas; `test-sector-hierarchy-persistence.mjs` cobre criação/renomeação/exclusão, rollback e bloqueios; `test-team-role-persistence.mjs` cobre CRUD de funções, rollback e cancelamento; `check-team-sector-list.mjs` valida agrupamento e escopo; `test-equipment-persistence.mjs` cobre CRUD e rollback de equipamentos; `check-launch-history-actions.mjs` cobre confirmação e tombstone.
- Esses arquivos foram inspecionados, não executados nesta etapa. São testes estáticos ou harnesses isolados e não provam sincronização real, autorização no banco, uso em aparelhos ou experiência completa.
- A busca por uma função dedicada de ordem de serviço não localizou `rOs`/formulário separado no código consultado; o tipo `os` aparece no catálogo de lançamentos genéricos. Isso limita a conclusão sobre o fluxo de manutenção.
- **Status:** bloco amplo concluído parcialmente com código, migrations, Edge Function e scripts. Nenhum teste foi executado; nenhum dado real foi consultado; nenhuma alteração foi feita no repositório antigo, código do Novo-Supertudo, banco, Supabase ou Cloudflare. A auditoria geral permanece parcial.

### 32.7 Classificação preliminar consolidada

| Área | Preservar | Aprimorar / validar |
|---|---|---|
| Equipe | Hierarquia, múltiplos setores, IDs estáveis, liderança explícita | Alcance individual, CRUD por campo, cargo versus função |
| Avaliações | Individual, responsável, clima, histórico e grupos | Completude, privacidade, participação, amostra e ponderação |
| Configurações | Histórico imutável, baseline, agendamento e conflito | Paginação, completude histórica e execução agendada |
| Perfil/arquivos | Avatares, armazenamento privado e acesso por perfil | Anexos privados ligados a registros, limites e retenção |
| Refrigeração | Campos de manutenção e histórico genérico | Ciclo completo de OS, prazo, peças, validação e fechamento |

A classificação é preliminar e não autoriza retirar funções nem iniciar implementação.


## 33. Auditoria parcial de Conferência colaborativa, notificações, evidências e relatórios (20/12/2026)

**Fontes inspecionadas:** `conference-collaboration.js`, `index.html`, migrations de Conferência, notificações, evidências e relatórios, Edge Functions `push-notifications` e `bug-reports`, módulos de lembretes e entrega Web Push, scripts de contrato/persistência/confiabilidade. Código antigo somente leitura; testes inspecionados, não executados.

### 33.1 Conferência simultânea por produto

- A colaboração reserva cada item individualmente no servidor; duas pessoas podem trabalhar na mesma lista em produtos diferentes. Uma reserva ativa bloqueia a segunda pessoa no mesmo item e identifica o responsável na interface.
- Reserva usa lease padrão de 180 segundos, renovação periódica de 45 segundos e limite de 60–300 segundos na RPC. A reserva expirada precisa ser readquirida antes do salvamento; não deve sobrescrever reserva ativa de outra pessoa.
- RPC de gravação verifica token privado, validade da reserva e existência do item; operação em lote usa bloqueio de linha e revalidação após obter o lock para reduzir corrida entre alterações simultâneas. Metadados registram quem conferiu.
- Tokens de reserva foram movidos para schema privado; a tabela pública expõe somente metadados necessários para mostrar quem está trabalhando. Acesso de escrita é mediado por RPCs autenticadas.
- Cliente usa identificadores estáveis de produto, reconcilia por ID quando a lista muda, atualiza via Realtime e protege edição de campos enquanto outro funcionário mantém a reserva.
- A marcação offline não reserva item; informa falta de internet. Falha na RPC não cria uma reserva local falsa.
- **Direção:** preservar reserva individual, identificação do colega, renovação, expiração, revalidação no servidor, mesclagem por ID e registro de autoria. Melhorar mensagens de estado, indicação clara de “em edição”, “reserva prestes a expirar”, “salvo”, “aguardando conexão” e “conflito”, com recuperação guiada e sem apagar o rascunho.

### 33.2 Rascunhos locais e proteção contra perda

- Rascunhos de Conferência são gravados em IndexedDB por organização, usuário, conferência e aba; transações solicitam durabilidade estrita quando o navegador suporta.
- O cliente solicita armazenamento persistente do navegador quando disponível, grava operações pendentes e itens por ID, e recupera rascunhos após reabertura.
- Se a sessão/aba anterior não puder ser identificada, o sistema só copia automaticamente um rascunho anterior quando existe exatamente um candidato para aquele usuário/organização/conferência. Se houver vários, não escolhe silenciosamente para evitar misturar trabalhos.
- Logout aguarda a proteção do rascunho; se a gravação local falhar, cancela a saída para não perder marcações. O salvamento na nuvem permanece ação manual e usa identificador idempotente para repetição após resposta perdida.
- O histórico de versão antigo documenta proteção para listas grandes (incluindo cenário de 130 produtos), pausas longas e recuperação local; rascunhos permanecem no aparelho, não são sincronizados automaticamente entre dispositivos.
- **Limites e melhoria:** IndexedDB pode ser removido pelo navegador/sistema, armazenamento persistente pode ser negado e cópia local não equivale a backup em nuvem. Novo app deve mostrar estado real do rascunho, última gravação, aparelho de origem, aviso de armazenamento indisponível e opção segura de recuperar/exportar; avaliar autosave no servidor com rascunhos privados e versionados, sem confundir rascunho com registro oficial.
- O fluxo antigo depende de operação manual de salvar na nuvem; avaliar salvamento automático em etapas ou botão único com confirmação inequívoca, sem alterar dados do servidor antes da validação.

### 33.3 Notificações e Web Push

- Notificações são individuais por usuário/organização, com chave única de deduplicação; assinaturas Web Push são privadas ao backend e únicas por usuário/endpoint.
- A interface acompanha status Realtime, identifica conexão/conectando/reconectando/offline, tenta recuperar canal com intervalo limitado de 3 segundos, observa mudanças online/offline e retorno ao primeiro plano. Logout cancela retry e reinicia estado.
- Histórico faz paginação de 500 registros por consulta; a limpeza geral grava um marco individual por usuário e apaga somente notificações até aquele horário, impedindo reaparecimento de notificações legadas no próximo carregamento.
- Exclusão individual e geral só atualiza a interface depois de confirmação positiva do servidor; falha ou ausência de sessão não deve apagar cópias locais. Exclusões remotas via Realtime removem somente o item correspondente.
- Notificações genéricas de sincronização foram suprimidas para evitar ruído. Falhas de envio para endpoints expirados (404/410) levam à remoção da assinatura; falhas transitórias são contabilizadas.
- Lembrete automático de Conferência roda por cron no backend, usa fuso `America/Recife` como padrão, consulta listas anteriores à data atual e envia aos participantes resolvidos. A deduplicação é por conferência/data da lista/usuário, impedindo repetição do mesmo lembrete.
- **Limites:** configuração de distribuição por função existe no endpoint, mas modo diferente de `all` retorna 409 e ainda não está disponível. O fluxo auditado de lembrete é específico de Conferência; não prova lembretes automáticos gerais de Rotina, validade, temperatura, pedidos ou tarefas. O cron foi inspecionado em migrations e código, não confirmado em execução no ambiente real.
- **Direção:** preservar sincronização de notificações entre dispositivos, deduplicação, recuperação, limpeza por usuário e Web Push. Acrescentar preferências por categoria/urgência/horário e canal, agrupamento de avisos, resumo diário e distribuição por cargo somente após definir regras de negócio e garantir que avisos críticos não sejam silenciados. Permitir configurar lembretes da Rotina e pendências importantes, com limites para evitar excesso.

### 33.4 Fotos, evidências e anexos

- O bucket privado `rotinas-evidencias` aplica RLS por caminho, organização e permissão de leitura/escrita do registro de Rotina. O cliente verifica sessão e organização, envia JPEG, gera URL assinada de uma hora e permite remoção autorizada.
- O bucket privado `profile-avatars` aceita WebP até 100 KiB; cada pessoa pode alterar/remover somente seu avatar, e leitura de outras pessoas depende da visibilidade do perfil.
- O módulo de Notas oferece desenho inserido no conteúdo como imagem embutida, além de texto e checklist. Não é o mesmo que um repositório geral de anexos com metadados, tipos, versões e acesso herdado.
- **Limite:** nas fontes inspecionadas, não foi identificado um fluxo geral de anexos para todos os registros. Isso não invalida o requisito já aprovado para fotos/PDFs/documentos privados vinculados a registros.
- **Direção:** preservar evidências de Rotina e avatar privado; ampliar para anexos vinculados a comentários, registros e ocorrências, com validação de MIME e conteúdo real, tamanho/quantidade, nome seguro, antivírus/varredura quando viável, URLs temporárias, autorização por registro, retenção e trilha de acesso. Mostrar miniatura, progresso, falha, tentar novamente e remover conforme permissão. Não armazenar arquivos públicos nem confiar apenas em extensão do nome.

### 33.5 Relatórios e exportação

- O código antigo possui exportação de Desempenho em CSV com BOM UTF-8 e separador ponto e vírgula, incluindo indicadores do escopo, período atual/anterior, pessoas, setor, Rotina, avaliações e índice síntese.
- A exportação aplica o escopo disponível: loja, setor, liderança ou pessoa; perfis sem acesso amplo não podem escolher escopos superiores.
- XLS/XLSX/CSV são usados como formatos de importação em alguns fluxos, incluindo movimentação/conferência; isso não comprova exportação XLSX.
- Não foi localizado uso de biblioteca/geração PDF no `index.html` inspecionado. A exportação identificada de Desempenho é CSV; PDF e Excel não foram comprovados nesse fluxo.
- **Inconsistência importante:** o CSV antigo ainda exporta “Checklists completos” e inclui média de avaliações e índice síntese. Para o Novo-Supertudo, a decisão aprovada é que execução e desempenho operacional sejam baseados na Rotina; Checklist serve para administrar modelos incorporados à Rotina. Avaliação/opinião deve ficar separada do desempenho objetivo, e ranking só deve existir com critérios comparáveis e amostra suficiente.
- **Direção:** preservar CSV e escopo por permissão, mas reconstruir exportações com a mesma fonte e filtros da tela. Acrescentar PDF e XLSX com cabeçalho, período, filtros, data/hora, definições, denominadores, unidades, amostras, notas de dados incompletos e identificação do nível de acesso. Exportação não pode incluir dados fora do alcance individual/módulo.

### 33.6 Diagnóstico de falhas

- O fluxo de relatório de bugs exige sessão autenticada e vínculo ativo à organização; limita frequência a oito relatórios por usuário em dez minutos, agrupa erros por fingerprint, conta ocorrências e filtra tokens, chaves, JWTs, e-mails e parâmetros sensíveis antes de enviar ao GitHub.
- O banco de relatórios técnicos não concede acesso direto a usuários comuns; operações são mediadas pela Edge Function. Administração pode reprocessar até 20 relatórios pendentes/fracassados por chamada.
- **Direção:** preservar coleta consentida e minimizada; no novo app, oferecer diagnóstico legível, código de erro, opção de copiar detalhes e envio voluntário, sem incluir dados operacionais ou pessoais. A equipe de gestão deve acompanhar erros por módulo, versão, frequência e impacto sem ver conteúdo sensível desnecessário.

### 33.7 Classificação preliminar consolidada

| Área | Preservar | Aprimorar / acrescentar |
|---|---|---|
| Conferência | Reserva individual, autoria, sincronização, mesclagem e idempotência | Estados visíveis, recuperação guiada e proteção de rascunho entre dispositivos |
| Notificações | Realtime, Web Push, deduplicação, histórico paginado e recuperação | Preferências por categoria, horários e lembretes da Rotina |
| Evidências | Storage privado e RLS por registro de Rotina | Anexos gerais, progresso, validação, retenção e auditoria |
| Relatórios | CSV, escopo e filtros por permissão | PDF/XLSX, definições e alinhamento total com a Rotina |
| Diagnóstico | Consentimento, sanitização e agrupamento de erros | Painel de saúde por módulo e retorno compreensível ao usuário |

**Limites da etapa:** scripts e migrations foram lidos, não executados; não houve teste real de dois aparelhos, Push, cron, navegador offline ou permissões com JWTs. Não foi consultado o estado atual do banco nem a configuração de produção. Nenhum código, banco, Supabase, Cloudflare ou repositório antigo foi alterado. A auditoria geral permanece parcial.

A classificação é preliminar e não autoriza retirar funções nem iniciar implementação.


## 34. Auditoria parcial de autenticação, contas, equipamentos, histórico e segurança (20/12/2026)

**Fontes inspecionadas:** Edge Functions `login-usuario`, `login-empresa`, `criar-usuario-empresa` e `config-history`; `index.html`; migrations de histórico/agendamento e notificações; scripts de criação idempotente, persistência de equipamentos, segurança de cabeçalhos, padrões de interface, Service Worker e Web Push; `package.json`. Código antigo somente leitura; testes inspecionados, não executados.

### 34.1 Login e restauração de sessão

- Existem dois fluxos de login por usuário/senha: seleção de empresa + usuário + senha (`login-empresa`) e usuário + senha (`login-usuario`). Ambos validam formatos e limites de senha de 8 a 128 caracteres, consultam vínculo ativo e autenticam via Supabase Auth.
- O login por empresa verifica situação da organização (`active` ou `trial`), vínculo ativo, perfil ativo, e restringe conta com vínculos em mais de uma organização sem autorização Master. A função de login simples consulta até um vínculo ativo; o novo projeto terá uma organização única, sem replicar a arquitetura multiempresa antiga.
- Cliente aplica timeout às operações de autenticação, confere se o ID da sessão corresponde ao perfil retornado, valida a identidade armazenada na restauração, aguarda a leitura inicial da equipe/nuvem antes de abrir o app e limpa sessão local incompleta após falha. Logout pede confirmação e aguarda o fluxo de proteção de rascunhos da Conferência.
- O evento `SIGNED_OUT` interrompe sincronização, limpa cache privado de avatar e estado autenticado local. A tela de login não é renderizada prematuramente durante restauração.
- **Não localizado:** fluxo de recuperação de senha por e-mail/link ou redefinição autônoma do próprio usuário nas fontes de login/interface pesquisadas. O gerenciamento administrativo permite atualizar a senha de uma conta existente, mas isso não substitui recuperação segura pelo titular.
- **Não comprovado:** expiração por inatividade configurável, encerramento remoto de todas as sessões, lista de dispositivos/sessões, limitação específica por IP/usuário nos endpoints de login, testes de força bruta e recuperação de conta em produção. O Supabase pode aplicar proteções próprias, mas elas não foram verificadas nesta auditoria.
- **Direção:** preservar login individual, validação da sessão, restauração segura e logout protegido. Acrescentar recuperação de senha por fluxo com token de uso limitado, gestão de sessões/dispositivos, revogação remota, proteção de tentativas e mensagens que não revelem se determinado usuário existe. Definir tempo de sessão e reautenticação para ações sensíveis. Não armazenar senhas no app nem em logs.

### 34.2 Criação, alteração e revogação de acessos

- A Edge Function de gestão exige sessão autenticada e vínculo ativo de administrador na organização selecionada. A empresa informada serve para localizar o registro; não autoriza por si só a operação.
- Usuários e permissões são validados no servidor; nomes de usuário seguem formato de 3–40 caracteres; senha de criação/alteração, quando enviada, 8–128; permissões são lista limitada a 200 itens.
- A função impede alterar o acesso Master protegido pela plataforma, não permite que administrador revogue o próprio acesso e impede rebaixamento do próprio acesso administrativo por esse fluxo.
- Revogação desativa o vínculo organizacional; se a pessoa não tiver outro vínculo ativo, desativa também o perfil. A operação tenta reverter a desativação do vínculo se falhar a contagem ou atualização do perfil.
- Alteração de senha usa a API administrativa do Supabase; atualização de vínculo altera cargo, permissões, funcionário associado e status ativo.
- Criação verifica usuário já existente. Repetição idempotente para o mesmo funcionário recupera o ID de uma conta ativa já criada; associação a outro funcionário retorna conflito. Conta desativada pode ser reativada após validar o perfil inativo. Falhas posteriores à criação tentam remover perfil e usuário de autenticação.
- **Limites:** o teste `check-account-creation-idempotency.mjs` é uma verificação estática do contrato de recuperação; não simula duas requisições concorrentes nem falhas reais de Auth/DB. O script existe como `check:account-creation`, mas não aparece no comando `build:deploy` inspecionado. A revogação não mostra chamada explícita de encerramento de todas as sessões Auth já abertas; é necessário verificar que RLS e Edge Functions revalidam vínculo ativo a cada operação e que sessões antigas não conservam acesso por dados em cache.
- **Direção:** preservar autorização de administrador, proteção Master, idempotência e compensação de falhas. No Novo-Supertudo, implementar cargo + permissões herdadas + ajustes individuais + alcance por módulo/registro, com RLS como autoridade. Revogar acesso deve bloquear operações imediatamente no servidor, encerrar sessões conforme suportado, limpar caches locais e explicar ao usuário quando a sessão foi revogada. Testar criação duplicada concorrente, rollback e revogação em outro dispositivo.

### 34.3 Cadastro e edição de equipamentos

- Cadastro antigo contém nome, número/identificação, tipo, temperatura ideal e tolerável.
- Valida nome obrigatório, valores numéricos e regra tolerável estritamente maior que o ideal.
- Edição mantém ID estável; criação gera novo ID. Falha de gravação restaura o snapshot anterior e mantém o formulário aberto; falha de exclusão restaura o equipamento; cancelamento da exclusão não altera dados.
- Exclusão informa que registros antigos ficam sem vínculo com o equipamento. Isso evita apagar os lançamentos históricos, mas perde a relação direta com o cadastro removido.
- Teste `test-equipment-persistence.mjs` cobre criação, edição, exclusão, cancelamento e rollback por harness local; não comprova sincronização real, concorrência, RLS ou consistência entre dispositivos.
- **Direção:** preservar campos e limites de temperatura. Aprimorar para arquivar/desativar equipamento em vez de excluir fisicamente quando houver histórico; manter identificação e snapshot do nome/tipo nos lançamentos antigos. Validar duplicidade de patrimônio/número, equipamento em uso, limites por categoria e alterações de limites com histórico/auditoria.

### 34.4 Histórico e agendamento de configurações

- A migration cria histórico de configuração com organização, módulo, registro, tipo, revisão, conteúdo, exclusão lógica, horário de registro/efetivação, autor e origem. Tabela sem acesso direto de `anon`/usuários autenticados; leitura via Edge Function.
- Backfill tenta importar eventos de `audit_log` e cria baseline dos registros atuais. Portanto, o histórico anterior ao início da captura pode ser incompleto; baseline não reconstitui todas as versões antigas.
- Trigger `capture_app_config_history` está associado a INSERT/UPDATE de `app_records`; exclusões físicas não são eventos cobertos por esse trigger. Confirmar que fluxos de remoção são sempre tombstones/soft delete ou criar evento explícito antes de qualquer exclusão física.
- A Edge Function valida token Supabase, organização e vínculo ativo. Histórico e agendamentos ficam restritos a admin/gerente; a ação `apply-due` pode ser solicitada por qualquer membro ativo, conforme comentário e validação do endpoint.
- Histórico retorna no máximo 200 itens e agendamentos 100, sem paginação observada. Agendamento exige data futura, revisão-base atual e objeto válido; índice impede mais de um agendamento pendente por registro.
- RPC aplica até 50 itens vencidos por lote, com transação, `FOR UPDATE SKIP LOCKED`, revalidação de revisão-base e status de conflito explícito quando o registro mudou. Isso protege contra sobrescrever configuração alterada depois do agendamento.
- **Limites:** execução automática do cron e tratamento operacional de falhas não foram confirmados no ambiente real; já foi identificado que uma migration configura cron, mas não foi testado. CORS usa origem curinga nas Edge Functions inspecionadas; revisar allowlist de origens na arquitetura nova. Paginação, retenção e exportação do histórico ainda precisam de definição.
- **Direção:** preservar trilha imutável para usuários comuns, baseline, autoria, revisão, agendamento, cancelamento e conflitos. Acrescentar paginação, filtros por módulo/autor/período, comparação visual entre versões, restauração como nova revisão (nunca reescrever histórico), motivo da mudança e confirmação para configurações críticas.

### 34.5 Cabeçalhos, cache e segurança de interface

- `_headers` define quatro proteções: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY` e `Permissions-Policy` restringindo câmera à própria origem e desativando microfone/geolocalização.
- O script de segurança verifica presença desses cabeçalhos, cópia no build protegido e execução no pipeline. CSP foi intencionalmente adiada até existir plano testado de nonce/hash para scripts inline e CDNs; não classificar a ausência atual como falha isolada sem considerar essa dependência.
- Testes de Service Worker simulam fallback de ativos essenciais em offline/HTTP 5xx, preservam respostas 4xx, evitam servir app antigo em navegação quando o servidor responde 5xx e removem somente caches antigos do próprio app.
- Teste de padrões de UI contém verificações estáticas de contraste WCAG AA em tokens, foco visível, teclado, modais, labels/ARIA, estados de validação, confirmação de exclusão, sessão, sincronização e tamanhos/estrutura de componentes. Não equivale a auditoria manual com leitor de tela, testes de toque ou dispositivos reais.
- **Direção:** preservar cabeçalhos e cache controlado; definir CSP por nonce/hash com política explícita de CDNs antes da publicação; testar câmera necessária, embeds, scripts e integrações sob CSP. Acrescentar testes de segurança automatizados e validação manual assistiva, sem quebrar a captura de fotos.

### 34.6 Cobertura dos testes e integração contínua

- `package.json` contém verificações separadas para UI, build/configuração Supabase, versão, histórico de atualização, cabeçalhos, avaliação pública, desempenho, equipamentos, catálogo, recebimento de frios, Painel, navegação, notificações, sincronização, hierarquia/equipe, Rotina, Service Worker, seletores, receitas, movimentação, histórico de produtos, Notas, importação, Conferência, lembretes e Web Push.
- O comando `build:deploy` reúne a maior parte dessas verificações antes de gerar o build protegido. `check:account-creation` existe, mas não está incluído nessa sequência.
- Verificações são de naturezas diferentes: alguns testes executam funções isoladas em harnesses simulados; outros inspecionam contratos estáticos do HTML/migrations. Nenhum resultado de execução foi obtido nesta auditoria.
- Não há evidência aqui de cobertura E2E abrangente com banco real, JWTs de cargos diferentes, dois aparelhos simultâneos, leitor de tela, dispositivos lentos, rede intermitente, cron real ou restauração de backup.
- **Direção:** preservar verificações rápidas e segmentadas; criar matriz rastreável requisito → teste → resultado; executar checks em grupos e reservar E2E para fluxos críticos. Acrescentar cenários Auth concorrente/revogação, RLS por alcance, autosave/recuperação, conflitos, uploads privados, paginação e restauração. Não aumentar Actions sem necessidade; não usar CircleCI nem Snyk.

### 34.7 Classificação preliminar consolidada

| Área | Preservar | Corrigir / aprimorar / acrescentar |
|---|---|---|
| Autenticação | Login individual, restauração validada, logout protegido | Recuperação de senha, sessões, revogação remota e proteção contra tentativas |
| Acessos | Administração autorizada, idempotência, proteção Master | RLS imediata após revogação, teste concorrente e escopo individual |
| Equipamentos | Campos e limites, rollback | Arquivamento e vínculo histórico permanente |
| Configurações | Histórico, baseline, agendamento e conflito | Paginação, comparação/restauração e captura de exclusões |
| Segurança | Cabeçalhos, cache controlado, testes estáticos | CSP planejada, E2E e validação assistiva real |
| Testes | Checks segmentados e build protegido | Incluir check de criação, matriz requisito/teste e E2E crítico |

**Limites da etapa:** arquivos e scripts foram inspecionados, não executados; nenhuma chamada foi feita ao Supabase de produção; não houve teste de sessão real, força bruta, revogação multiaparelho, cron, RLS com JWTs ou leitor de tela. Nenhum código, banco, Supabase, Cloudflare ou repositório antigo foi alterado. A auditoria geral permanece parcial.

A classificação é preliminar e não autoriza retirar funções nem iniciar implementação.

## 35. Etapa 1 — Recuperação do contexto (20/12/2026)

Esta seção registra a Etapa 1 do documento de transferência: leitura do documento oficial, conferência dos commits, identificação do que já foi auditado e do que falta. Não repete auditorias concluídas.

### 35.1 Commits verificados na `main`

- `f7dd8f205aad4b2931b0ca4a9e0aae3fa4b9c1b1` (último), precedido por sete commits de documentação da conta `AFSKY001`: `481013b`, `8e53b54`, `5ae4de7`, `c83e302`, `e675134`, `e4d86f7` e `f7dd8f2`, todos alterando somente este arquivo.
- `ed15853` (consolidação das decisões de organização única e da diretriz de evolução), anterior a essa sequência.
- Verificado: as decisões aprovadas anteriores permanecem; as seções 27 a 34 estão presentes.

### 35.2 Auditorias parciais já registradas

- Seção 27: Painel e processos relacionados.
- Seção 28: estrutura aprovada do menu Gestão.
- Seções 29 e 30: lançamentos operacionais e permissões, incluindo perdas, vencidos, avariados, recebimento de frios, pedidos e movimentação.
- Seção 31: sincronização, RLS, avaliações e recebimento.
- Seção 32: equipe, avaliações internas, configurações e refrigeração.
- Seção 33: Conferência colaborativa, rascunhos, notificações, evidências e relatórios.
- Seção 34: autenticação, contas, equipamentos, histórico de configurações, cabeçalhos e cobertura dos testes.

### 35.3 Ainda não auditado ou sem seção própria

- **Catálogo e estoque:** cadastro de produtos, códigos, saldos, alterações de preço, duplicidades e importação de arquivos não têm seção de auditoria própria.
- **Bloco de Notas:** citado no levantamento, sem auditoria.
- **Hierarquia de setores:** citada no levantamento e nas seções 4 e 10, sem auditoria dedicada.
- **Exclusão e restauração:** citadas como requisitos, sem levantamento completo do comportamento antigo.
- **Testes:** a seção 34.6 cobre parcialmente a matriz. Não foram executados testes contra dados reais.
- **Módulo Ajustes:** sem auditoria própria; há apenas cobertura dispersa nas seções 32 e 34.

### 35.4 Limites desta etapa

- Esta etapa foi de leitura e conferência documental. Nenhum código, teste, banco, Supabase, Cloudflare ou repositório antigo foi alterado ou executado.
- A stack proposta no documento de transferência não foi registrada como aprovada (pendência 14).
- A proposta de tablet "sidebar compacta" do documento de transferência não substitui a regra aprovada na seção 7 (menu lateral a partir de 600 dp; barra inferior abaixo disso).

### 35.5 Próxima etapa

Etapa 2 do documento de transferência (matriz de funcionalidades), iniciando pelos blocos ainda sem auditoria da seção 35.3. Depende de autorização do usuário.

## 36. Etapa 2 — Auditoria parcial dos blocos pendentes (20/12/2026)

**Fonte:** repositório antigo `AFSKY001/super-tudo`, commit `115b97b` (18/12/2026), lido em clone superficial, somente leitura. Nenhum arquivo foi alterado.

**Limite de inspeção:** o `index.html` do antigo tem cerca de 1,15 MB e trechos ofuscados; a leitura é parcial. Os testes abaixo foram executados apenas localmente, sobre funções puras ou sintaxe. Não foram executados testes de navegador, de persistência, de Supabase nem em dados reais.

### 36.1 Catálogo e Estoque

- **Encontrado:** funções de catálogo no `index.html` (cerca de 58 ocorrências de "catalog" e 22 de "Estoque"), com agrupamento por código normalizado e histórico por módulo.
- **Teste executado localmente:** `scripts/test-stock-catalog.mjs`, 9 cenários, todos aprovados.
- **Comportamento verificado no teste:** quantidade e preço iguais a zero permanecem visíveis no histórico; código igual reúne um único produto; histórico de módulos diferentes é preservado; nome descritivo mais longo vira o nome exibido.
- **Não verificado:** importação de arquivos, alteração de preços em fluxo real, tratamento de duplicidades pela interface e divergências de saldo.
- **Classificação preliminar:** Preservar a regra de agrupamento por código e a preservação do histórico. Verificar antes de classificar importação e duplicidades.

### 36.2 Bloco de Notas

- **Encontrado:** `notes.js` (362 linhas), com permissões `l:notes`, `r:notes` e `m:notes`, abas, cores, marcadores, listas de verificação, rascunhos e sincronização por canal.
- **Regras observadas:** só o autor pode editar as próprias notas, salvo quando a nota está compartilhada e o usuário tem permissão de moderação. Conteúdo HTML passa por lista branca de tags e atributos, e imagens só são aceitas em PNG base64 com tamanho limitado.
- **Teste executado localmente:** `scripts/check-notes.mjs`, passou, com 113 verificações de contrato e fallback em execução isolada.
- **Não verificado:** compartilhamento entre usuários reais, sincronização entre aparelhos e comportamento em falha de rede.
- **Classificação preliminar:** Preservar as regras de autoria, compartilhamento e sanitização. Aprimorar a clareza das permissões de moderação para o usuário.

### 36.3 Hierarquia de setores

- **Encontrado:** núcleo puro `scripts/sector-hierarchy.mjs`, que migra o catálogo legado de setores sem duplicar nomes equivalentes e registra conflitos em aberto (`ambiguous-existing-name`).
- **Teste executado localmente:** `scripts/check-sector-hierarchy.mjs`, todos aprovados. A pré-visualização está em `sector-hierarchy-preview.html`.
- **Não verificado:** persistência (`test-sector-hierarchy-persistence.mjs` existe, mas não foi executado) e uso real pela interface.
- **Classificação preliminar:** Preservar a migração sem duplicação e o registro de conflitos. A regra deve virar base compartilhada (seção 4).

### 36.4 Exclusão, arquivamento e restauração

- **Encontrado:** referências a `deleted_at` (cerca de 14 ocorrências), vocabulário de "arquivo" e "arquivado" (mais de 40 ocorrências somadas) e a lógica de sincronização que trata `server.deleted_at`.
- **Não verificado:** o fluxo completo de exclusão, a lista de registros arquivados e a restauração por módulo. Não há inventário consolidado de quais entidades suportam restauração.
- **Classificação preliminar:** Preservar o arquivamento onde existir. Acrescentar, somente após inventário, a restauração autorizada exigida na seção 13. Nenhuma retirada.

### 36.5 Ajustes

- **Encontrado:** apenas 3 menções a "Ajustes" no `index.html`. A configuração de Notas aparece em `ntSettingsHTML` com modo de distribuição, e o histórico de configurações foi registrado na seção 34.
- **Não concluído:** o módulo Ajustes não tem inventário próprio. Permanece a pendência de auditoria, com leitura parcial.

### 36.6 Testes executados nesta etapa

| Verificação | Resultado |
|---|---|
| `scripts/test-stock-catalog.mjs` | 9 cenários aprovados |
| `scripts/check-sector-hierarchy.mjs` | aprovado |
| `scripts/check-notes.mjs` | 113 verificações aprovadas |

Nenhum outro teste foi executado. Os comandos não acessaram Supabase, Cloudflare nem dados reais.

### 36.7 Pendências desta etapa

- Inventário de entidades com exclusão e restauração (módulo por módulo).
- Auditoria de importação de arquivos e duplicidades no catálogo.
- Auditoria do módulo Ajustes.
- Execução de testes de persistência de setores e de sincronização, em ambiente controlado.

## 37. Exclusão, arquivamento e restauração — inventário preliminar (20/12/2026)

**Fonte:** repositório antigo, commit `115b97b`, somente leitura. Leitura de `notes.js`, `index.html` e migrações. Nenhum teste de navegador ou de banco foi executado.

### 37.1 Padrões encontrados

| Padrão | Onde aparece | Comportamento observado |
|---|---|---|
| Arquivamento lógico de tipos | Rotina e avaliações, tela Tipos | Tipo com histórico é arquivado, não apagado. Tipos padrão não podem ser excluídos. Para voltar a usar, o tipo é restaurado em Tipos. |
| Arquivamento de atividades pessoais | Migração do módulo antigo | Atividades pessoais e marcações foram retiradas da sincronização e arquivadas logicamente. |
| Exclusão de setor com confirmação | Hierarquia de setores | Pede confirmação ("os registros históricos serão preservados") e bloqueia a exclusão enquanto houver atividades vinculadas. |
| Restauração de configuração em falha local | Setores e checklists | Criar, renomear ou excluir setores restaura os dados anteriores quando o salvamento local falha. Não é restauração pelo usuário. |
| Notas: arquivar, lixeira, restaurar e excluir | Bloco de Notas | Nota pode ser arquivada, movida para a lixeira (soft delete via `deleted_at`), restaurada ou excluída definitivamente. |

### 37.2 Notas: regras observadas

- Abas "Minhas", "Equipe", "Arquivadas" e "Lixeira", com filtros coerentes com `archived` e `deleted_at`.
- Exclusão definitiva e esvaziamento da lixeira pedem confirmação pela caixa interna `stConfirm`.
- **Remoção automática:** notas na lixeira há mais de 30 dias são apagadas definitivamente pela própria aplicação, na abertura da aba Lixeira e somente com conexão. A remoção depende de o usuário abrir a aba e de o aparelho estar online.
- A remoção automática filtra por organização e autor. Ainda assim, é uma exclusão definitiva disparada pelo cliente, sem registro de auditoria identificado.

### 37.3 Lacunas

- Não há inventário consolidado de quais tabelas possuem `deleted_at` ou `archived`. Só foram encontradas nas migrações de Notas e de configurações (`app_config_history`).
- Não há tela ou função geral de restauração por módulo, nem lixeira unificada para registros operacionais.
- Lançamentos, Rotina e Conferência não mostram, nesta leitura, um mecanismo de recuperação de registros excluídos.

### 37.4 Classificação preliminar

- **Preservar:** arquivamento de tipos com histórico; confirmação antes de excluir; bloqueio de exclusão de setor com vínculos; lixeira de notas com restauração.
- **Corrigir (a avaliar):** remoção automática das notas da lixeira feita pelo cliente. A proposta é mover essa regra para o servidor, com registro de auditoria, porque hoje depende de abrir a aba e estar online.
- **Acrescentar (após inventário e aprovação):** restauração autorizada para registros operacionais excluídos, conforme a seção 13.

## 38. Ajustes e importação de arquivos — inventário preliminar (20/12/2026)

### 38.1 Ajustes

- **Encontrado:** módulo de Ajustes com folhas de configuração "organizadas por assunto", busca rápida, identificação do perfil, diagnóstico do aparelho, histórico de configurações, agendamento de mudanças e configuração de distribuição de notificações. A seção 34 já registra histórico e agendamento.
- **Evidência:** o histórico de versões do aplicativo registra padronização de cartões, busca e menus de Ajustes entre dezembro de 2026 e o diagnóstico do aparelho de 28/11/2026. Isso é registro de mudanças, não prova de funcionamento.
- **Não verificado:** conteúdo completo de cada folha, permissões por folha e fluxos de gravação.
- **Status:** Ajustes continua **parcialmente auditado**. Não declarar conclusão.

### 38.2 Importação de arquivos

- **Encontrado:** importação de perdas registrada como "mais segura" na versão 3.74.87. Há script de teste `scripts/test-csv-import.mjs`.
- **Teste executado localmente:** `test-csv-import.mjs` passou. Cobre BOM, delimitadores, aspas escapadas, separadores entre aspas, campos com quebra de linha, CRLF e aspas malformadas.
- **Não verificado:** importação de catálogo e de movimentações em dados reais, detecção de duplicidades e mensagens de rejeição ao usuário.

### 38.3 Transformação de produtos

- O histórico de versões registra "Restauração de Transformação de produtos" (3.74.52) e ícone da Transformação (3.74.53).
- Esse recurso **não aparece no levantamento inicial da seção 24**. Deve ser inventariado antes de qualquer decisão sobre o módulo.

## 39. Mapa dos menus do Super Tudo antigo (20/12/2026)

**Fonte:** `index.html` do repositório antigo, commit `115b97b`, leitura somente. A estrutura abaixo vem da definição de menus (`PG`) e das listas de seções (`RSEC`). Alguns rótulos estão ofuscados no arquivo e foram marcados como "não resolvido". Nenhum menu foi acessado em execução.

### 39.1 Estrutura observada

**Grupo "Menus" (primeiro nível):**
- Painel.
- Rotina.
- Avaliações.
- Desempenho.

**Grupo de Gestão (segundo nível):**
- Lançamentos (chave `r:lanc`).
- Rotina (`r:rot`).
- Avaliações.
- Conferências (`r:conf`).
- Equipamentos (`r:eqp`).
- Setores.
- Um item com rótulo não resolvido.

**Grupo "Registros – lançamentos":** um item para cada tipo de lançamento, incluindo Checklist, Pedido p/ prateleira, Entregas, Requisições, Etiquetas e outros.

**Grupo "Bloco de notas":**
- Ver notas compartilhadas (`r:notes`).
- Criar e gerenciar notas próprias (`l:notes`).
- Moderar notas da equipe (`m:notes`).

**Lista de seções (`RSEC`):** Lançamentos, Rotina, Avaliações, Desempenho, Equipe, Setores, Estoque, Pedidos p/ Compras, dois itens não resolvidos e Plano 5W2H.

**Ajustes:** o menu de configurações é acessado por uma rota separada (`config`) e contém histórico de atualizações, histórico de configurações e ferramentas administrativas liberadas por permissão. Não há, nesta leitura, um item "Ajustes" no grupo "Menus".

### 39.2 Permissões de acesso aos menus

- Acesso total para os papéis `master`, `admin` e `gerente`.
- Demais usuários acessam itens conforme a lista de permissões. As chaves seguem os prefixos `r:` (ver), `l:` (criar/gerenciar) e `m:` (moderar).
- A aba Avaliações tem regra própria: liberada por `ava` ou pelo papel de gerente.
- Pedidos para Compras e Conferências têm regra própria de criação.
- A permissão legada `ava` também libera a entrada em Gestão, para preservar o acesso antigo.

### 39.3 Comparação com a navegação aprovada (seção 7)

| Item do antigo | Destino proposto no novo | Observação |
|---|---|---|
| Painel | Painel | Corresponde. |
| Rotina (nível 1 e Gestão) | Rotina | Aparece em dois lugares no antigo; no novo, deve haver um só ponto de entrada. |
| Avaliações (nível 1) | Gestão > Avaliações | Conflito: a seção 28 coloca Avaliações dentro de Gestão, mas no antigo aparece como item de primeiro nível. Decisão a registrar. |
| Desempenho | Desemp. | Corresponde. |
| Lançamentos e tipos | Gestão > Lançamentos | Corresponde à seção 28. Os tipos precisam de inventário próprio. |
| Conferências | Não definido | Não aparece na seção 28. Pendência. |
| Equipamentos | Não definido | Não aparece na seção 28. Pendência. |
| Setores | Gestão ou Ajustes | Não definido. A seção 28 não lista Setores; a seção 4 trata a hierarquia como base compartilhada. |
| Equipe | Gestão > Equipe | Corresponde. |
| Estoque | Não definido | Pendência 15 (Catálogo). |
| Pedidos p/ Compras | Gestão > Lançamentos (Pedidos para compras) | Corresponde, sujeito à auditoria da seção 30.4. |
| Plano 5W2H | Não definido | Não aparece na seção 28. |
| Bloco de notas | Recurso compartilhado | Seção 26 e seção 36.2. |
| Ajustes | Ajustes | Corresponde. Sem inventário completo. |
| Transformação de produtos | Não definido | Encontrado no histórico de versões, não no menu. Pendência 15. |

### 39.4 Conflitos e pendências de decisão

1. **Avaliações:** dentro de Gestão (seção 28) ou no primeiro nível (como no antigo)?
2. **Conferências, Equipamentos, Setores, Estoque, Plano 5W2H e Transformação:** cada um precisa de destino (módulo próprio, item de Gestão, item de Ajustes ou retirada com justificativa). A seção 28 proíbe novos itens em Gestão sem aprovação.
3. **Rotina em dois lugares:** confirmar um único ponto de entrada.

### 39.5 Limites

- Dois itens de Gestão e dois de `RSEC` têm rótulo ofuscado e não foram resolvidos.
- Não foi verificada a visibilidade de cada item para cada papel em execução.
- A classificação acima é preliminar.

### 28.A Decisões de navegação confirmadas em 20/12/2026 (atualização da seção 28)

Esta subseção atualiza a seção 28 sem alterar o texto original acima.

- **Avaliações** permanece dentro de Gestão, conforme a seção 28. **Desempenho** permanece no primeiro nível, com indicadores e progresso operacional, sem duplicar a consulta das avaliações. Decisão já tomada; não reaberta.
- **Rotina** tem um único ponto de entrada na navegação principal. Não há entrada duplicada em Gestão. Checklist é ferramenta de administração de modelos da Rotina, não item de menu.
- **Itens sem destino** (Conferências, Equipamentos, Setores, Estoque, Plano 5W2H e Transformação de produtos) **não serão tratados como módulos novos automaticamente**. Cada funcionalidade será classificada como:
  1. Incorporar a um módulo existente;
  2. Incorporar aos recursos administrativos ou ferramentas compartilhadas;
  3. Preservar como recurso interno, sem item próprio no menu;
  4. Propor retirada, somente com justificativa e aprovação do usuário.
- Nenhum item novo de Gestão será acrescentado sem aprovação. Estrutura vigente de Gestão: Lançamentos, Rotina, Avaliações e Equipe.
- Não descartar funcionalidades úteis apenas por não terem item próprio no menu.

### 28.B Status

A auditoria de itens sem destino continua **em andamento**. Não considerar concluída enquanto houver itens pendentes da seção 40.

## 40. Inventário dos itens sem destino (20/12/2026)

**Fonte:** repositório antigo `115b97b`, leitura somente. Níveis usados: **encontrado no código**, **testado localmente** (somente scripts de funções puras ou de contrato), **confirmado em execução** (nenhum item confirmado nesta etapa). Nenhuma classificação abaixo autoriza criar módulo, remover função ou alterar a estrutura de Gestão.

### 40.1 Achado estrutural: tipos de lançamento fora da lista aprovada

O cadastro de lançamentos do antigo (`FS`) contém tipos que **não constam** na lista aprovada de Gestão > Lançamentos (seção 28):

| Tipo no antigo | Lista aprovada (seção 28)? | Situação |
|---|---|---|
| Temperaturas | Sim | — |
| Perdas (incluindo vencidos e avariados sem troca) | Sim (Perdas, Vencidos, Avariados) | — |
| Recebimento de frios | Sim | — |
| Pedidos para compras | Sim | — |
| Movimentação | Sim | — |
| **Transformação** (`trf`) | Não | Decisão necessária |
| **Plano 5W2H** (`w5`) | Não | Decisão necessária |
| **Checklist** (`ck`) | Não (ferramenta da Rotina, seção 28.A) | Tratar como ferramenta da Rotina |
| **Pedido p/ prateleira** (`ped`) | Não | Decisão necessária |
| **Entregas** (`ent`) | Não | Decisão necessária |
| **Requisição p/ produção** (`req`) | Não | Decisão necessária |
| **Vendas por caixa** (`cx`) | Não | Decisão necessária |
| **Lote** | Não | Decisão necessária |
| Etiquetas (`etiq`) | Não | Decisão necessária |

A lista aprovada fecha Gestão em quatro áreas. Os tipos marcados como "Decisão necessária" precisam ser incorporados a um tipo existente (por exemplo, como subtipo de Lançamentos ou de Movimentação), tratados como ferramenta administrativa, ou propostos para retirada. Nenhum pode ser incluído sem aprovação expressa.

### 40.2 Conferências

- **Encontrado:** fluxo colaborativo com reserva por produto, rascunhos locais e metadados de conferência (seção 33). Histórico de versões com 7 entradas, a mais recente em 12/12/2026 ("Reorganiza os acessos de Conferência e Desempenho").
- **Testado localmente:** `check-conference-collaboration.mjs`, `check-conference-layout.mjs` e `check-conference-reminder-background.mjs` existem, mas **não foram executados nesta etapa**. Os scripts `test-conference-*` dependem de ambiente e não foram executados.
- **Confirmado em execução:** nenhum.
- **Utilidade:** alta, já documentada. Não há evidência de que seja um módulo independente no sentido do menu; funciona como fluxo de trabalho.
- **Classificação preliminar:** **Preservar como recurso interno** (fluxo de conferência acessado a partir de Lançamentos ou Rotina, conforme a auditoria). Decisão final depende da auditoria funcional da seção 33.

### 40.3 Equipamentos

- **Encontrado:** cadastro e controle de equipamentos com limites de temperatura (histórico 3.75.64, de 04/12/2026) e persistência com rollback (seção 34.3).
- **Testado localmente:** `test-equipment-persistence.mjs` passou. Cobre rollback em falha de gravação ou exclusão, criação, edição e exclusão bem-sucedidas, e cancelamento.
- **Confirmado em execução:** nenhum.
- **Relação com outros itens:** vinculado aos lançamentos de temperatura (seção 29.2).
- **Classificação preliminar:** **Incorporar a Gestão > Lançamentos (Temperaturas)** como cadastro de apoio, ou a Ajustes como cadastro administrativo. Decisão depende da estrutura de Temperaturas, ainda não inventariada.

### 40.4 Setores

- **Encontrado:** hierarquia de setores com responsabilidades, subsetores e migração de catálogo legado (seção 36.3). Histórico de versões: 4 entradas, incluindo a correção de responsabilidades por setor (3.75.95, 08/12/2026).
- **Testado localmente:** `check-team-sector-list.mjs` e `check-sector-hierarchy.mjs` passaram. `test-sector-hierarchy-persistence.mjs` existe, **não executado**.
- **Confirmado em execução:** nenhum.
- **Classificação preliminar:** **Incorporar aos recursos administrativos e à estrutura de Equipe**, conforme a orientação recebida. Não criar módulo de Setores.

### 40.5 Estoque

- **Encontrado:** catálogo de produtos agrupado por código normalizado, com histórico vindo de Desperdício, Perdas e outros lançamentos (seção 36.1). Histórico de versões: 3 entradas. Uma correção evita chaves duplicadas (3.75.90, 07/12/2026).
- **Testado localmente:** `test-stock-catalog.mjs` passou (9 cenários).
- **Confirmado em execução:** nenhum.
- **Observação:** não há migração específica de estoque no repositório. A persistência, nesta leitura, depende do estado sincronizado (`S.log`), e não de tabela dedicada. Isso precisa ser confirmado antes de qualquer decisão.
- **Classificação preliminar:** **Auditar antes de decidir.** Possível destino: recurso de Lançamentos ou de Desempenho. Não criar módulo de estoque sem finalidade e integração definidas.

### 40.6 Plano 5W2H

- **Encontrado:** tipo de lançamento `w5` com título próprio e campos definidos no cadastro de lançamentos (seção 40.1). Não há migração, teste nem entrada no histórico de versões dedicada. Uma entrada de histórico cita "Plano 5W2H" entre as permissões de Lançamentos, Conferências, Equipe e Setores.
- **Testado localmente:** nenhum.
- **Confirmado em execução:** nenhum.
- **Classificação preliminar:** **Auditar antes de decidir.** Hipótese a verificar: pode ser absorvido pela Rotina (plano de ação com responsável e prazo) ou virar ferramenta compartilhada de acompanhamento. Não é decisão tomada.

### 40.7 Transformação de produtos

- **Encontrado:** tipo `trf`, com data, setor, produto de origem, quantidade de origem, produto resultante e quantidade resultante. Histórico de versões: restauração em 23/11/2026 (3.74.52 e 3.74.53), com a função voltando a ficar disponível em Registro > Lançamentos. Remoção registrada em 3.28.0 (07/11/2026), sem detalhe nesta leitura.
- **Testado localmente:** nenhum.
- **Confirmado em execução:** nenhum.
- **Observação:** não há migração específica. Como a remoção de 3.28.0 e a restauração de 3.74.52 aconteceram, o comportamento atual precisa ser confirmado antes de classificar.
- **Classificação preliminar:** **Auditar regras e finalidade antes de decidir.** Possível destino: subtipo de Movimentação, se houver transferência de estoque. Não criar módulo.

### 40.8 Resumo para decisão

| Item | Situação | Próxima ação |
|---|---|---|
| Conferências | Preservar como fluxo interno | Auditoria funcional |
| Equipamentos | Incorporar a Temperaturas (proposta) | Inventariar Temperaturas |
| Setores | Incorporar a Equipe e administração | Confirmar com o usuário |
| Estoque | Auditar | Confirmar persistência |
| Plano 5W2H | Auditar | Definir finalidade com o usuário |
| Transformação | Auditar | Confirmar regra e relação com Movimentação |
| Tipos fora da lista (40.1) | Decisão do usuário | Aprovar incorporação, ferramenta ou retirada |

### 40.9 Limites

- Nenhum item foi confirmado em execução.
- Testes executados nesta etapa: `test-stock-catalog.mjs`, `test-equipment-persistence.mjs`, `check-team-sector-list.mjs`, `check-sector-hierarchy.mjs`, `check-notes.mjs` e `test-csv-import.mjs`, todos locais.
- A auditoria geral permanece **em andamento**.

## 41. Auditoria de Temperaturas e Equipamentos (20/12/2026)

**Autorização:** decisão do usuário registrada em 20/12/2026 para investigar o fluxo completo de Temperaturas e Equipamentos. **Fonte:** repositório antigo `115b97b`, leitura somente. **Não executado em navegador, banco ou Supabase.**

### 41.1 Registro de temperatura (lançamento `temp`)

- **Encontrado:** campos de data, hora, equipamento, período (Manhã, Tarde ou Noite), temperatura em °C, observações e responsável. O tipo aparece em Lançamentos.
- **Regra de validação:** a versão 3.75.64 (04/12/2026) registra "Valida lançamento de temperatura e equipamento" e "Valida limites de temperatura dos equipamentos". A validação compara a leitura com a faixa do equipamento.
- **Histórico:** a organização dos lançamentos de temperatura (3.33.0) e a exportação de recuperação de temperaturas e equipamentos (3.48.0) são de novembro de 2026.
- **Não confirmado:** a mensagem exata de alerta quando a temperatura sai da faixa. Não encontrei texto de alerta de temperatura fora da faixa no código lido. Sem essa confirmação, não é possível afirmar que o aplicativo avisa o usuário.

### 41.2 Cadastro de equipamentos

- **Encontrado:** cada equipamento tem identificador, nome, número, tipo (`k`), temperatura ideal (`ideal`) e tolerância (`tol`).
- **Testado localmente:** `test-equipment-persistence.mjs` passou. Cobre gravação bem-sucedida, edição, exclusão, cancelamento e reversão em falha de gravação ou exclusão.
- **Relação com registros:** o registro de temperatura referencia o equipamento. Não encontrei, nesta leitura, regra que bloqueie a exclusão de um equipamento com registros vinculados. Precisa ser verificado.

### 41.3 Alertas e ordens de serviço

- **Encontrado:** o Painel gera alerta do tipo `refrigeration` quando há ordens de refrigeração em aberto ("ordem(ns) de refrigeração em aberto"). A seção 32.5 já registra as ordens de serviço.
- **Não encontrado:** alerta automático de temperatura fora da faixa.

### 41.4 Permissões

- As permissões de temperatura seguem o padrão de Lançamentos (`l:` e `r:`). O cadastro de equipamentos segue regra administrativa (`adm`), conforme a seção 29.1.

### 41.5 Classificação preliminar

- **Preservar:** registro por período, validação contra a faixa do equipamento, cadastro com ideal e tolerância, reversão em falha, exportação de recuperação.
- **Acrescentar (proposta, depende de confirmação):** alerta explicável quando a leitura sair da tolerância, com origem, equipamento, horário e responsável, conforme a regra de alertas da seção 6.1.
- **Corrigir (a verificar):** bloqueio ou aviso ao excluir equipamento com registros vinculados.
- **Destino proposto para Equipamentos:** apoio de Gestão > Lançamentos (Temperaturas), como cadastro. Não criar item de menu próprio.

### 41.6 Lacunas

- Nenhum registro de temperatura foi executado em ambiente real.
- Não há teste automatizado da validação de faixa identificado nesta leitura.
- O fluxo de exportação e as regras de relatório de temperatura precisam de inventário próprio.

## 42. Auditoria de Conferências (20/12/2026)

**Autorização:** decisão do usuário registrada em 20/12/2026. **Fonte:** repositório antigo `115b97b`, leitura somente. **Não executado em navegador, banco ou Supabase.**

### 42.1 Criação e execução

- **Encontrado:** conferência é uma lista de produtos com identificador estável, mesclagem por identificador e registro de quem conferiu (`conference-collaboration.js`, 940 linhas).
- **Testado localmente:** `check-conference-collaboration.mjs` concluiu com código de saída 0 e 1 PASS ("estáveis, reservas exclusivas por item, usuários em produtos diferentes, mesclagem atômica e atribuição ao conferente"). As mensagens de erro impressas durante a execução correspondem aos cenários de falha simulados, como conflito de sincronização e interrupção, e não indicam falha do teste.
- **Testado localmente:** `check-conference-reminder-background.mjs` e `check-conference-layout.mjs` passaram.

### 42.2 Colaboração e reservas

- **Encontrado:** funções de banco `claim_conference_item`, `release_conference_item_claims`, `renew_conference_item_claims` e `apply_conference_item_ops`, com versões privadas em `private.*`.
- **Regra:** cada produto é reservado individualmente. Uma reserva ativa bloqueia outra pessoa no mesmo item. Reserva expirada precisa ser readquirida antes de salvar (seção 33.1).
- **Não confirmado em execução:** comportamento de reservas simultâneas entre dois usuários reais.

### 42.3 Conclusão, histórico e evidências

- **Encontrado:** histórico de versões registra padronização de histórico e revisão da conferência (3.37.0, 18/11/2026), bloqueio por atraso (3.31.20) e origem dos itens classificados manualmente (3.75.77, 06/12/2026).
- **Encontrado:** metadados de conferência e de reserva em migrações de 11/12/2026.
- **Não encontrado nesta leitura:** fluxo explícito de conclusão com trava de itens pendentes. Precisa de verificação na interface.

### 42.4 Permissões e lembretes

- **Encontrado:** `get_conference_reminder_config` e `verify_conference_cron_secret` indicam lembretes em segundo plano, verificados por segredo de cron.
- **Regra:** as permissões de Conferências seguem `r:conf` e a regra própria de criação (seção 29.1).

### 42.5 Classificação preliminar

- **Preservar:** reserva por item, identificação do colega, renovação e expiração, mesclagem por identificador, proteção de rascunhos, histórico de autoria.
- **Aprimorar:** mensagens de estado (em edição, reservado, salvo, aguardando conexão, conflito), conforme a seção 33.1.
- **Destino proposto:** fluxo interno, acessado a partir de Lançamentos ou Rotina, sem item próprio de menu. Confirmar com o usuário onde a conferência deve aparecer.

### 42.6 Lacunas

- Nenhuma conferência executada em ambiente real.
- Conclusão, evidências e permissões finas precisam de teste em execução.
- Testes `test-conference-*` dependem de ambiente e não foram executados.

## 43. Investigação dos oito tipos de lançamento sem destino (20/12/2026)

**Orientação do usuário:** preservar os oito tipos para investigação, sem aprovar retirada. Não transformar cada tipo em lançamento independente. Investigar o que cada função faz, os dados que mantém, quem usa, as permissões e as dependências.

**Fonte:** repositório antigo `115b97b`, leitura somente. Achados abaixo são de código encontrado, sem execução.

| Tipo | Achado no código | Pendência para decidir |
|---|---|---|
| Transformação (`trf`) | Campos: data, setor, produto de origem, quantidade de origem, produto resultante e quantidade resultante. Restaurada em 23/11/2026. | Confirmar regra de conversão e se ela afeta o estoque (seção 40.7). |
| Plano 5W2H (`w5`) | Tipo com título e campos próprios. Sem migração, teste ou entrada de histórico dedicada. | Verificar campos e uso; avaliar integração com Rotina. |
| Pedido p/ prateleira (`ped`) | Campos de data, produto e repositor. | Verificar se é operação de Movimentação. |
| Entregas (`ent`) | Campos de data, hora, bairro, entregador e demais informações de entrega. | Verificar se é mais amplo que Recebimento de frios. Campos sugerem fluxo de entrega ao cliente, não de recebimento. |
| Requisição p/ produção (`req`) | Campos de data, setor, produto, quantidade e unidade. | Verificar atendimento e baixa de estoque. |
| Vendas por caixa (`cx`) | Não inventariado nesta etapa. | Verificar origem dos dados e utilidade antes de definir destino. |
| Lote | Não inventariado nesta etapa. | Verificar se é rastreabilidade de produto ou operação. |
| Etiquetas (`etiq`) | Não inventariado nesta etapa. | Verificar se é impressão ou identificação operacional. |

**Limites:** esta etapa não confirmou o comportamento de nenhum tipo em execução. Vendas por caixa, Lote e Etiquetas exigem leitura adicional antes de qualquer classificação.

### 43.1 Decisões pendentes do usuário

1. Confirmar, após a auditoria de Equipamentos e Temperaturas, o destino de Equipamentos.
2. Definir onde a conferência deve aparecer para o usuário: a partir de Lançamentos, de Rotina ou em outro local.
3. Confirmar se o alerta automático de temperatura fora da faixa deve ser proposto como melhoria.

### 43.2 Status

A auditoria de Temperaturas e Equipamentos e a de Conferências estão **parcialmente concluídas**. Os oito tipos seguem **em investigação**. Nada está marcado como concluído.

## 44. Menus principais — definição do usuário (20/12/2026)

**Status:** proposta do usuário registrada em 20/12/2026. **Não aprovada** até a confirmação das pendências 44.3. Não cria módulo nem altera a seção 28 até a confirmação.

### 44.1 Menus principais pedidos

- **Painel**
- **Rotina**
- **Conferência**
- **Gestão**
  - Lançamentos:
    - Movimentação
    - Recebimento de frios
    - Etiquetas
    - Pedido para compras
    - Vencidos e avariados
    - Temperaturas
  - Rotina
  - Avaliações
  - Equipe
- **Ajustes**

### 44.2 Comparação com decisões anteriores

| Ponto | Decisão anterior | Proposta atual | Situação |
|---|---|---|---|
| Desempenho | Primeiro nível (seções 7, 9 e 28.A) | Não aparece na lista | **Conflito** |
| Conferência | Fluxo interno, sem item próprio (seção 42.5) | Item de primeiro nível | **Mudança** de decisão |
| Etiquetas | Dentro de Lançamentos? Não estava na lista da seção 28 | Dentro de Lançamentos | Acréscimo a confirmar |
| Perdas | Listada em Lançamentos (seção 28) | Não aparece na lista | **Conflito** |
| Pedido para compras | Em Lançamentos | Em Lançamentos | Coincide |
| Movimentação, Recebimento de frios, Vencidos e avariados, Temperaturas | Em Lançamentos | Em Lançamentos | Coincide |
| Rotina | Único ponto de entrada (seção 28.A) | Aparece em primeiro nível e também dentro de Gestão | **Conflito** com a regra de entrada única |
| Avaliações e Equipe | Dentro de Gestão | Dentro de Gestão | Coincide |
| Ajustes | Primeiro nível | Primeiro nível | Coincide |

### 44.3 Pendências que dependem do usuário

1. **Desempenho:** permanece no primeiro nível (decisão anterior) ou sai do menu principal?
2. **Barra inferior do celular:** a seção 7 aprovou cinco itens (Painel, Rotina, Desemp., Gestão, Ajustes). Com Conferência no primeiro nível, são seis itens. Qual item sai do celular, ou a Conferência fica dentro de Gestão ou Rotina?
3. **Perdas:** deve constar em Lançamentos, como na seção 28, ou foi retirada da lista?
4. **Rotina duplicada:** confirmar que a Rotina aparece só no primeiro nível e que Gestão tem apenas um atalho, ou que ela fica somente dentro de Gestão.
5. **Etiquetas:** confirmar que é item de Lançamentos, não de outro menu.

### 44.4 Efeito na auditoria

Enquanto as pendências 44.3 não forem respondidas, a seção 28 segue válida e os destinos da seção 40 permanecem preliminares. Esta proposta não remove nenhuma funcionalidade. Conferência, Etiquetas, Perdas e Desempenho continuam preservados no inventário.

## 45. Decisão final de menus principais (20/12/2026)

**Decisão do usuário, registrada em 20/12/2026.** Esta seção revisa a seção 7 (navegação no celular), a seção 9 (estrutura funcional) e a seção 28.A (regra de entrada única de Rotina). A seção 44 fica como histórico da proposta anterior.

### 45.1 Menus principais (5)

1. **Painel**
2. **Rotina** (execução e marcação de atividades, como no Super Tudo antigo)
3. **Conferência**
4. **Gestão**
5. **Ajustes**

Não há outros menus principais.

### 45.2 Estrutura de Gestão

- **Lançamentos**
  - Movimentação
  - Recebimento de frios
  - Etiquetas
  - Pedido para compras
  - Vencidos e avariados
  - Perdas
  - Temperaturas
- **Rotinas**: centro de configuração da Rotina. Nele se montam modelos, atribuições e demais ajustes da Rotina. A execução e a marcação ficam no menu principal Rotina.
- **Avaliações**
- **Equipe**
- **Desempenho**

### 45.3 Ajustamentos às decisões anteriores

- **Seção 7 (celular):** a barra inferior passa a ser Painel, Rotina, Conferência, Gestão e Ajustes. Desempenho sai da barra e fica dentro de Gestão.
- **Seção 9:** Desempenho deixa de ser módulo principal e passa a ser item de Gestão. Rotina continua como módulo de execução e ganha um centro de configuração dentro de Gestão.
- **Seção 28.A (entrada única de Rotina):** a regra fica revista. Existem duas entradas com funções diferentes: **Rotina** no menu principal, para execução e marcação, e **Gestão > Rotinas**, para configuração. Não são duplicidade, porque cada uma tem uma função própria.
- **Seção 44:** a proposta anterior foi substituída por esta decisão.

### 45.4 Conferência

Conferência é menu principal. Esta decisão substitui a classificação preliminar da seção 42.5, que a tratava como fluxo interno.

### 45.5 Pontos não detalhados (não bloqueiam o registro)

- Conteúdo exato da tela Rotina no menu principal: manter o comportamento de marcação do Super Tudo antigo, conforme a seção 25.
- Conteúdo exato de Gestão > Rotinas: a ser detalhado na auditoria de Rotina.
- Lugar de Setores: segue a seção 40.4 (estrutura de Equipe e administração), a confirmar.
- Lugar do item de Ajustes em relação aos recursos administrativos: a ser detalhado na auditoria de Ajustes.

### 45.6 Efeito sobre os itens sem destino

Com esta decisão, os destinos preliminares da seção 40 mudam assim:
- **Plano 5W2H, Transformação e Estoque:** continuam sem item próprio. Destino a definir na auditoria funcional.
- **Conferências:** item principal, conforme a seção 45.4.
- **Equipamentos:** apoio de Temperaturas em Gestão > Lançamentos, a confirmar.

Nenhuma funcionalidade foi removida.

## 46. Auditoria do módulo Rotina (20/12/2026)

**Escopo:** menu principal **Rotina** (execução e marcação) e **Gestão > Rotinas** (configuração de modelos e atribuições), conforme a seção 45. **Fonte:** `routine.js` (791 linhas), `index.html` e migrações, repositório antigo `115b97b`, leitura somente.

### 46.1 Papéis e permissões

- **Encontrado:** funções `routineRole`, `routinePermissions`, `canManageModels`, `canAssignModels`, `canSee` e `canMark`. Separam quem monta modelos, quem atribui, quem vê a equipe e quem marca a execução.
- **Encontrado no banco:** 36 migrações relacionadas à Rotina, incluindo funções `can_read_routine_record`, `can_write_routine_record`, `guard_routine_occurrence_history` e `guard_routine_app_record_write`. Há regra hierárquica de visibilidade e restrição de escrita pessoal.
- **Testado localmente:** os scripts de contrato passam nesta leitura, mas não há teste de permissão executado contra o banco real.

### 46.2 Modelos e atribuições

- **Encontrado:** criação, edição, duplicação, cópia de atividades, importação de checklist e atribuição de modelos a pessoas (`newModel`, `editModel`, `duplicateModel`, `copyActivities`, `importChecklist`, `assignChecklistModel`).
- **Regra de atribuição:** atribuições são criadas, removidas e reatribuídas sem duplicar e sem apagar histórico. Modelos manuais não são alterados pela atribuição (`check-routine.mjs`, terceiro bloco, PASS).
- **Encerramento de atribuição:** ao encerrar uma atribuição, as ocorrências pendentes são dispensadas, e o histórico permanece (migração `dismiss_pending_routine_occurrences_on_assignment_end`).

### 46.3 Recorrência, calendário e progresso

- **Encontrado:** recorrências por data, diária, semanal, mensal e por intervalo (`bindRecurrenceFields`, `syncRecurrenceFields`).
- **Testado localmente:** `check-routine-calendar.mjs` passou com 24 cenários de regressão (calendário, recorrência e progresso).
- **Testado localmente:** `check-routine.mjs` passou em três blocos: integração com a tela de modelos, núcleo de datas locais e migração de dias, e atribuições.

### 46.4 Execução e marcação (menu principal)

- **Encontrado:** `list`, `card`, `refreshTaskRow`, `openDetails`, `todaySummary`, `summaryForPeople` e `periodSummaryForPeople`.
- **Fotos:** caminho próprio de armazenamento de fotos da Rotina, com validação de forma do caminho (`validate_routine_photo_path_shape`) e acesso restrito.
- **Não confirmado em execução:** fluxo de marcação real, com fotos, horário limite e conclusão por funcionário.

### 46.5 Indicadores

- **Encontrado:** resumos de hoje e de período por pessoa, com execução, pendências, atrasos e dispensas.
- **Regra da seção 6.3:** a Rotina é a fonte oficial de desempenho operacional. Os indicadores do Painel e de Desempenho devem consumir essa fonte.
- **Não verificado:** se cada indicador representa o que diz medir. Precisa de auditoria com dados reais.

### 46.6 Preservação e evolução (seção 25)

| Capacidade | Classificação preliminar |
|---|---|
| Modelos reutilizáveis, atribuição individual, recorrências, histórico | Preservar |
| Dispensa de pendências ao encerrar atribuição | Preservar |
| Foto obrigatória, opcional ou dispensada | Preservar |
| Pendências persistentes | Aprimorar (investigar) |
| Edição de uma ocorrência sem alterar a recorrência inteira | Aprimorar (investigar; verificar se já existe) |
| Atribuição em lote | Aprimorar (investigar) |
| Justificativa e dispensa autorizada | Acrescentar se ausente (verificar) |

### 46.7 Gestão > Rotinas

- **Papel:** centro de configuração. Concentra criação e edição de modelos, cópia e importação, e atribuições. A execução fica no menu principal Rotina.
- **Pendência:** confirmar quais telas de configuração vivem em Gestão > Rotinas e quais, se houver, continuam no menu principal.

### 46.8 Limites

- Nenhuma execução real de Rotina foi feita.
- Não foram verificadas as regras de hierarquia com dados reais.
- A classificação é preliminar.

## 47. Auditoria do módulo Ajustes (20/12/2026)

**Escopo:** menu principal **Ajustes**. **Fonte:** função `rConfig` e cartões de configuração em `index.html`, repositório antigo `115b97b`, leitura somente.

### 47.1 Estrutura observada

**Conta e aparelho**
- Trocar senha.
- Sair.
- Aparência e acessibilidade (tema e movimento neste aparelho).
- Sons e notificações (neste aparelho).
- Diagnóstico do aparelho (rede, armazenamento e recursos locais).

**Ajuda e suporte**
- Ajuda.
- Relatar problema.
- Sincronizar relatórios de erros (envio de relatórios pendentes ao GitHub).
- Histórico de atualizações.

**Administração** (permissão `adm`)
- Acessos e logins (gestão de usuários e permissões).
- Distribuição de notificações (quem recebe cada aviso).
- Histórico de configurações.
- Mudanças programadas.

### 47.2 Achados

- **Encontrado:** a separação entre configurações do aparelho e configurações da organização está clara. Itens do aparelho não dependem de permissão administrativa.
- **Ponto de atenção de privacidade:** "Sincronizar relatórios de erros" envia relatórios pendentes ao GitHub. Antes de manter esse recurso, é preciso confirmar quais dados vão nesses relatórios e se há consentimento e minimização, conforme a seção 16.
- **Ponto de atenção:** "Relatar problema" e o envio de relatórios de erro precisam de classificação de dados pessoais.
- **Testes locais:** `check-security-headers.mjs` e os testes de persistência de configuração foram inventariados na seção 34. Não foram executados nesta etapa.

### 47.3 Classificação preliminar

| Item | Classificação |
|---|---|
| Conta, sair, senha | Preservar |
| Aparência, acessibilidade, sons, diagnóstico do aparelho | Preservar; Aprimorar (acessibilidade e movimento, seção 15) |
| Ajuda, histórico de atualizações | Preservar |
| Relatar problema e sincronização de erros | **Corrigir/avaliar** privacidade e destino dos dados (seção 16) |
| Acessos e logins, distribuição de notificações | Preservar; reforçar regra do último administrador (seção 10) |
| Histórico e mudanças programadas | Preservar (seção 34.4) |

### 47.4 Lacunas

- Ajustes ainda não tem inventário completo de permissões por cartão.
- Não foram executados testes de Ajustes em navegador.
- Recuperação de senha e revogação de sessão estão na seção 34 e precisam de teste real.

## 48. Status após as auditorias de Rotina e Ajustes (20/12/2026)

- **Rotina (seção 46):** auditoria funcional parcial, com testes locais aprovados e execução real pendente.
- **Ajustes (seção 47):** auditoria parcial, com inventário de cartões concluído e permissões finas pendentes.
- **Os cinco menus principais** têm auditoria parcial: Painel (seção 27), Rotina (seção 46), Conferência (seção 42), Gestão (seções 28 a 32, 36 a 41, 46.7) e Ajustes (seção 47).
- **Nenhuma auditoria está concluída.**

### 48.1 Decisões pendentes do usuário

1. **Relatórios de erro:** manter a sincronização com GitHub como está, mudar para envio controlado ou retirar? Decisão de privacidade.
2. **Gestão > Rotinas:** confirmar quais configurações ficam ali e quais ficam em Ajustes, se houver.

### 48.2 Próximo bloco

Inventário de permissões por cartão de Ajustes e auditoria de Gestão > Lançamentos (Movimentação, Recebimento de frios, Etiquetas, Pedido para compras, Vencidos e avariados, Perdas e Temperaturas), para fechar os itens da seção 40.

## 49. Início da Fundação de código (20/12/2026)

**Autorização do usuário em 20/12/2026:**
- Stack aprovada (seção 3).
- Escopo da primeira etapa: **Fundação sem Supabase**: projeto base, navegação com os cinco menus principais, tokens de design e estados vazios. Sem banco, sem login real e sem permissões reais.
- Schema `novo_supertudo`: **autorizado somente depois** que o plano de migrações e o impacto no Gestor de Visitas forem apresentados e aprovados. Nada foi executado no Supabase.

### 49.1 Arquivos criados

- `package.json`: dependências com versões em faixa (`^`), ainda não instaladas.
- `tsconfig.json`, `vite.config.ts`, `index.html`.
- `src/main.tsx`, `src/App.tsx`, `src/navigation.ts` (cinco menus da seção 45).
- `src/components/ModulePlaceholder.tsx`: estado vazio explicativo, sem dados fictícios.
- `src/styles/tokens.css`: cores aprovadas (Petróleo, Jade, Gelo), tipografia Inter e escala da seção 6, espaçamentos, alvos de toque de 48 px e transições de 150–200 ms.
- `src/styles/global.css`: navegação mobile-first (barra inferior abaixo de 600 px e menu lateral a partir de 600 px), foco visível e `prefers-reduced-motion`.
- `.gitignore`.

### 49.2 Limites verificados

- **Não instalado:** o ambiente bloqueia instalação de pacotes (`npm` sem acesso à rede). Por isso dependências não foram instaladas.
- **Verificação parcial:** o compilador TypeScript local (`tsc` 7.0.2) foi executado sobre os arquivos TSX. Não houve erro de sintaxe. Os erros restantes são de tipos ausentes (módulos `react`, `react-router-dom`, `vite/client`) porque as dependências não estão instaladas. **Não houve build nem teste de execução.**
- **Valores provisórios:** as cores do tema escuro são provisórias e precisam de teste de contraste. Também precisam de validação o espaçamento de 4 dp entre ícone e rótulo (pendência 3) e a escala de tipografia em celular real.
- **Sem ícones:** os itens de menu usam apenas texto nesta etapa. Os ícones Material Symbols serão incluídos depois da validação de fonte e dependência.
- **Sem dados e sem lógica de negócio:** os módulos são placeholders.

### 49.3 Próximos passos

1. Instalar dependências e rodar `npm run build` em ambiente com rede, corrigindo erros de tipo e de build.
2. Validar navegação em celular e computador, em tema claro e escuro, com teste de contraste e de movimento reduzido.
3. Apresentar o plano de migrações do schema `novo_supertudo` e o impacto no Gestor de Visitas, para nova autorização antes de qualquer alteração no Supabase.
4. Iniciar a auditoria pendente (Lançamentos e permissões de Ajustes) em paralelo, sem bloquear a Fundação.

## 50. Publicação de teste no Cloudflare Pages (20/12/2026)

**Autorização do usuário em 20/12/2026:** criar o projeto para teste público da Fundação.

- **Projeto:** `novo-supertudo` (Cloudflare Pages, plano gratuito), conectado ao GitHub em `AFSKY001/Novo-Supertudo`, branch `main`.
- **Configuração de build:** comando `npm run build`, diretório de saída `dist`, variável `NODE_VERSION=22` nos ambientes de produção e de preview.
- **Primeira tentativa:** a criação com configuração completa falhou com erro interno do Cloudflare (HTTP 500). A criação com configuração mínima funcionou. As demais configurações foram aplicadas depois.
- **Deploy de produção:** `047ced06-21a3-4342-bd96-82f4eb9f915c`. As etapas de clonagem, instalação, build e publicação terminaram com sucesso no Cloudflare. **Isso confirma que as dependências instalam e que o TypeScript e o Vite compilam.**
- **URL de teste:** https://novo-supertudo.pages.dev
- **Projetos existentes não foram alterados:** `gestor-de-visitas` e `super-tudo-preview`.
- **Limite:** o acesso ao domínio não foi possível pelo ambiente de execução, então a navegação em celular e computador ainda precisa ser testada pelo usuário.

**Próximos passos:** o usuário testa a navegação em celular e computador, em tema claro e escuro. Depois, validar contraste e movimento reduzido, e preparar o plano de migrações do schema `novo_supertudo`, sem executar nada no Supabase até nova autorização.

### 50.1 Confirmação em execução

- Em 20/12/2026, o usuário informou que a publicação de teste funcionou. Essa confirmação registra que o link abre e que o build do Cloudflare passou. **Não registra** testes específicos de contraste, tema escuro, movimento reduzido nem navegação em celular e computador. Esses itens continuam pendentes.

## 51. Remoção do projeto Supabase do Super Tudo antigo (20/12/2026)

- **Autorização do usuário em 20/12/2026:** exportar os dados do projeto Supabase do Super Tudo antigo e, depois de baixado, apagá-lo.
- **Backup:** exportado em 20/12/2026 com 29.620 linhas em 31 tabelas, mais a estrutura (funções, políticas, triggers e índices). Foi entregue ao usuário fora do repositório, porque contém dados pessoais e segredos. Não foi versionado aqui.
- **Exclusão:** o usuário confirmou ter baixado o backup e apagou o projeto. Verificado em 20/12/2026: o único projeto Supabase restante é `gestor-de-visitas`.
- **Projeto do Novo-Supertudo criado em 20/12/2026:** projeto Supabase próprio, região sa-east-1, status ativo e saudável. O schema `novo_supertudo` ainda não foi criado. Antes de qualquer migração, é preciso apresentar o plano para aprovação.

## 52. Fundação do banco do Novo-Supertudo (20/12/2026)

**Autorização do usuário em 20/12/2026:** aprovação do plano do schema `novo_supertudo` no projeto Supabase próprio do Novo-Supertudo, com as decisões: schema exposto na API, login por usuário com e-mail técnico, criação de contas pelo aplicativo e Master com permissão total.

- **Migração aplicada:** `supabase/migrations/20261220190000_fundacao_novo_supertudo.sql`, no projeto próprio do Novo-Supertudo. O projeto do Gestor de Visitas não foi alterado.
- **Tabelas:** `organizacao` (uma única linha), `setores`, `cargos`, `permissoes_cargo`, `usuarios`, `usuario_setor`, `excecoes_permissao_usuario` e `auditoria`.
- **Segurança:** RLS ativo nas 8 tabelas. Funções `tem_permissao`, `eh_master` e `eh_administrador` decidem o acesso no banco. A auditoria só é lida por administradores e não aceita gravação direta. Usuários não são excluídos fisicamente. A aplicação não pode desativar nem rebaixar o Master, e sempre deve existir ao menos um administrador ativo.
- **Dados iniciais:** organização com o nome do Super Tudo antigo, a ser conferido pelo usuário; CNPJ e endereço vazios; quatro cargos (funcionário, encarregado, gerente e administrador). Só o cargo Administrador recebeu permissões, em todos os módulos. Os cargos de funcionário, encarregado e gerente ficam sem permissões até serem configurados nos Ajustes.
- **Master:** a conta do usuário recebeu o cargo de Administrador e o status de Master. Esse vínculo fica fora do repositório, porque contém dados pessoais.
- **Exposição na API:** o schema `novo_supertudo` foi adicionado à configuração de schemas expostos.
- **Verificação:** RLS conferido nas 8 tabelas. Acesso do Master à auditoria confirmado (11 registros). Acesso anônimo ao schema negado.

**Limites conhecidos**
- O alcance dos dados (setor, atribuídos, criados por mim) está gravado, mas ainda não é aplicado nas consultas. Isso será implementado junto com os módulos que têm dados.
- A criação de contas pela aplicação depende de uma Edge Function, ainda não criada.
- Os e-mails de convite e recuperação dependem de configurar um serviço de e-mail próprio.

## 53. Entrada, troca de senha e cadastro de usuários (20/12/2026)

**Autorização do usuário em 20/12/2026:** seguir com a tela de login e a criação de contas pelo Master.

- **Banco:** migração `usuarios_criacao_e_troca_senha` aplicada. Inclui o campo `troca_senha_pendente`, a função `pode_criar_usuarios`, a função `criar_usuario_app` e a função `concluir_troca_senha`. As três últimas são executadas com a sessão de quem chama, para respeitar as permissões e gravar a auditoria com o autor certo.
- **Edge Function `criar-usuario`:** publicada no projeto do Novo-Supertudo, com verificação de login (JWT). Ela confere a permissão no banco, cria a conta de login e, se o cadastro falhar, desfaz a conta criada. A chave de serviço fica somente no servidor.
- **Entrada:** por usuário (com o e-mail técnico `usuario@login.novo-supertudo.app`) ou por e-mail completo, para contas com e-mail real.
- **Primeiro acesso:** o usuário criado precisa trocar a senha temporária antes de usar o aplicativo.
- **Ajustes:** Administradores e o Master veem a lista de usuários, criam contas e desativam ou reativam usuários. O Master não pode ser desativado.
- **Configuração:** as variáveis `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY` ficam só na Cloudflare Pages, não no repositório. O arquivo `.env.example` mostra o formato.
- **Deploy:** build com sucesso na Cloudflare Pages após a configuração das variáveis.

**Pendências**
- Desativar o cadastro público no Supabase (Authentication > Sign In / Providers > Email, opção de permitir novos cadastros). Esta configuração não pode ser feita pelas ferramentas de banco.
- Redefinição de senha pelo administrador e recuperação por e-mail, que dependem de um serviço de e-mail próprio.
- Aplicação do alcance dos dados, que será feita junto com os módulos que têm dados.

## 54. Permissões por cargo em Ajustes (20/12/2026)

**Autorização do usuário em 20/12/2026:** preparar a configuração de permissões por cargo nos Ajustes.

- **Tela:** Ajustes > Permissões por cargo, visível para Administradores e para o Master. Permite marcar Criar, Ler, Editar e Excluir por módulo e escolher o alcance dos dados.
- **Proteção:** o cargo Administrador não pode perder a permissão de Editar em Ajustes, para não trancar o sistema. O Master sempre tem acesso total no banco.
- **Alcance:** a escolha é gravada, mas o alcance por setor e por responsável só passa a valer junto com cada módulo.
- **Exceções individuais por usuário:** ainda não têm tela; a estrutura já existe no banco.
- **Validação:** build concluído na Cloudflare Pages. **Teste de uso:** o usuário confirmou em 20/12/2026 que a tela funcionou.

## 55. Redefinição de senha pelo administrador (20/12/2026)

**Autorização do usuário em 20/12/2026:** construir e publicar a redefinição de senha pelo administrador, junto com as exceções por usuário.

- **Banco:** migração `redefinicao_senha_pelo_administrador` aplicada. Inclui `pode_gerenciar_senhas` (Master ou permissão de editar Ajustes) e `marcar_troca_senha_pendente`, que grava a troca obrigatória no próximo acesso. Não permite que um não-Master altere o Master.
- **Edge Function `redefinir-senha`:** publicada com verificação de login (JWT). Confere a permissão no banco e só então altera a senha. Se a senha não puder ser alterada depois de marcada a troca, a função informa a falha.
- **Tela:** Ajustes > Usuários, botão **Redefinir senha** em cada usuário, exceto o Master. A senha temporária é digitada pelo administrador e entregue à pessoa por fora do sistema.
- **Limite conhecido:** sessões já abertas não são encerradas quando a senha é redefinida.
- **Deploy:** commit no `main` e build concluído na Cloudflare Pages.

## 56. Exceções de permissão por usuário (20/12/2026)

**Autorização do usuário em 20/12/2026:** construir e publicar as exceções por usuário, junto com a redefinição de senha.

- **Banco:** a tabela `excecoes_permissao_usuario` já existia. Não houve migração nova.
- **Tela:** Ajustes > Usuários, botão **Exceções** em cada usuário, exceto o Master. Para cada módulo (Painel, Rotina, Conferência, Gestão, Ajustes) há três opções: **Seguir o cargo** (remove a exceção), **Permitir tudo** (criar, ler, editar e excluir) e **Bloquear tudo**.
- **Regra:** a exceção prevalece sobre a permissão do cargo. Um módulo sem exceção segue o cargo.
- **Deploy:** commit no `main` e build concluído na Cloudflare Pages.
- **Teste de uso:** o usuário confirmou em 20/12/2026 que a função funcionou.

**Nome da organização:** o usuário confirmou em 20/12/2026 que "Atacarejo Super Tudo" está correto. Nenhuma alteração no banco foi necessária.

## 57. Encerramento de sessões ao desativar ou redefinir senha (20/12/2026)

**Autorização do usuário em 20/12/2026:** seguir com o encerramento de sessões abertas.

- **Verificação no banco:** todas as políticas de RLS passam por `eh_administrador()` ou `tem_permissao()`, e as duas checam se o usuário está ativo. Quem foi desativado já perde o acesso aos dados. Nenhuma migração foi necessária.
- **Edge Function `encerrar-sessoes`:** publicada com verificação de login (JWT). Confere a permissão de gerenciar senhas com a sessão de quem chama, recusa como alvo o Master e encerra todas as sessões da pessoa no Supabase Auth. A chave de serviço fica somente no servidor.
- **Tela:** Ajustes > Usuários chama a função ao desativar um usuário e também depois de redefinir a senha. Se a chamada falhar ao desativar, a tela informa que a sessão expira em instantes.
- **Deploy:** commit no `main` e build concluído na Cloudflare Pages.
- **Teste de uso:** o usuário confirmou em 20/12/2026 que funcionou.
- **Limite restante:** a sessão só é encerrada se a chamada funcionar. Se falhar, a pessoa perde o acesso aos dados de imediato, mas a tela pode continuar aberta até o token expirar.

## 58. Painel: estrutura por cargo (20/12/2026)

**Autorização do usuário em 20/12/2026:** aprovação de todos os pontos da auditoria do Painel (seção 27).

- **Estrutura:** um painel por cargo. Funcionário vê execução e bloqueios; encarregado vê equipe e pendências; gerente vê situação dos setores e tendências; administrador vê controles e alertas. O Master usa a visão de administrador.
- **Indicadores:** cada um mostra fonte, período, definição e o módulo de origem. A ordem dos blocos é fixa.
- **Alertas aprovados:** temperatura em risco nos últimos 3 dias (medições classificadas como atenção ficam de fora); procedimentos de hoje não preenchidos; ordens de refrigeração em aberto; avaliações abaixo de 4 em 10.
- **Estado atual:** a estrutura está publicada, mas todos os indicadores mostram "Aguardando o módulo". Nenhum dado real aparece antes da Rotina e da Gestão, porque esses módulos ainda não foram construídos. Não há dados fictícios.
- **Deploy:** commit no `main` e build concluído na Cloudflare Pages.
- **Pendente:** a Rotina deve ser construída antes que os indicadores de execução tenham dados. A origem do checklist do dia deve ser trocada de `S.runs` para as ocorrências da Rotina, conforme a seção 27.1.
- **Teste de uso:** pendente de confirmação do usuário.

## 59. Rotina: banco e primeira tela (20/12/2026)

**Autorização do usuário em 20/12/2026:** aprovação das cinco decisões da auditoria da Rotina (seção 25).

**Banco (migração `rotina_modelos_atribuicoes_ocorrencias`, aplicada):**
- Tabelas `rotina_modelos`, `rotina_atividades`, `rotina_atribuicoes` e `rotina_ocorrencias`, todas com RLS e auditoria.
- Recorrências: todos os dias, dias da semana, dia do mês, data única e período. Testadas no banco.
- `gerar_ocorrencias(data)`: cria as ocorrências do dia para as atribuições ativas. É idempotente.
- `concluir_ocorrencia(id, foto)`: exige permissão de editar Rotina. Se a atividade pede foto, a conclusão só acontece com o caminho da foto.
- `dispensar_ocorrencia(id, justificativa)`: exige permissão de editar Rotina, cargo de gerente ou administrador (ou Master) e justificativa preenchida.
- Atribuições não são apagadas. Ao encerrar, a data de encerramento é gravada e o histórico permanece.
- Fotos em bucket privado `rotina-fotos`, no caminho `<ocorrência>/<arquivo>`.

**Tela (`/rotina`):**
- **Hoje:** atividades do dia e pendências de dias anteriores. Concluir (com foto quando exigida) e dispensar (com justificativa).
- **Modelos:** criar modelo com atividades e recorrências, e atribuir modelo a uma pessoa a partir de uma data. Só aparece para quem pode criar ou editar Rotina.

**O que ainda não está pronto (pendências desta etapa):**
- **Fila de envio offline:** a decisão 3 previu fila para quando a internet cair. Ainda não foi implementada. Hoje, sem internet, a conclusão falha e nada é gravado.
- **Encerrar atribuição:** o banco permite, mas a tela ainda não tem o botão.
- **Edição de modelos e atividades:** ainda só é possível criar.
- **Calendário semanal e mensal, acompanhamento da equipe e indicadores:** não construídos.
- **Alcance dos dados:** as regras usam só as permissões por cargo. O alcance por setor ou por responsável ainda não é aplicado, como já registrado na seção 53.
- **Atribuição por encarregado:** hoje exige permissão de criar Rotina. A decisão 2 prevê encarregado com permissão de atribuir, o que ainda não está refletido no banco.
- **Testes automáticos da Rotina do sistema antigo:** não executados aqui.

**Deploy:** commit no `main` e build concluído na Cloudflare Pages.
**Teste de uso:** pendente de confirmação do usuário.

## 60. Gestão: Temperaturas e equipamentos (20/12/2026)

**Autorização do usuário em 20/12/2026:** aprovação das cinco decisões da Gestão (seções 29 e 30), incluindo a ordem de construção começando por Temperaturas.

- **Banco:** tabelas `gestao_equipamentos` e `gestao_temperaturas`, com RLS, auditoria e migração salva em `supabase/migrations`.
- **Limites:** o tolerável precisa ser maior que o ideal, no banco e na tela.
- **Classificação no servidor:** até o ideal = ok; acima do ideal e até o tolerável = atenção; acima do tolerável = risco. Testada no banco com valores de um freezer (limites −18 °C e −12 °C): −20 e −18 são ok; −15 e −12 são atenção; −10 é risco.
- **Alerta do Painel:** só o status risco entra no alerta de temperaturas (decisão da seção 58).
- **Tela (`/gestao`):** medições de hoje, registro de temperatura e cadastro de equipamento. Só aparece para quem tem a permissão correspondente.
- **Pendente:** edição e inativação de equipamentos na tela; edição de medições; ligar o card de temperaturas do Painel às medições reais; os demais lançamentos (vencidos e avariados, perdas, recebimento de frios, pedidos, movimentação), que aguardam a aprovação da auditoria de cada um, além de avaliações e equipe.
- **Deploy:** commit no `main` e build concluído na Cloudflare Pages.
- **Teste de uso:** pendente de confirmação do usuário.

## 61. Etiquetas dentro de Lançamentos (20/12/2026)

**Decisão do usuário em 20/12/2026:** incluir **Etiquetas** como item dentro de Lançamentos, além dos itens da seção 28.

- Esta decisão altera a lista fechada da seção 28, que passa a ter oito itens em Lançamentos: Temperaturas, Perdas, Vencidos, Avariados, Recebimento de frios, Pedidos para compras, Movimentação e Etiquetas.
- Não altera os demais itens do menu Gestão (Rotina, Avaliações e Equipe).
- Campos de referência do sistema antigo: data, repositor, assinatura, motivo e quantidade de etiquetas; e registro de etiquetas não colocadas, com data, produto, código, funcionário e observação. A auditoria completa de Etiquetas ainda não foi feita.
- **Status:** aprovada como item. Nenhum código foi escrito para Etiquetas.

## 62. Gestão: lançamentos copiados do Super Tudo antigo (20/12/2026)

**Autorização do usuário em 20/12/2026:** copiar o funcionamento dos lançamentos do Super Tudo antigo, sem as melhorias propostas.

- **Banco:** tabelas `gestao_perdas`, `gestao_vencidos` (com opção Com troca ou Sem troca), `gestao_avariados_sem_troca`, `gestao_etiquetas` e `gestao_etiquetas_nao_colocadas`. Todas com RLS, auditoria e as permissões do módulo Gestão.
- **Campos comuns (como no antigo):** data, setor, produto, código, quantidade, valor unitário, valor total e responsável. O valor total é digitado, como no antigo. A tela avisa quando o total não bate com quantidade × valor unitário, mas não bloqueia o salvamento.
- **Campos próprios:** motivo (perdas); tipo de troca, lote e validade (vencidos); destino (avariados sem troca); repositor, motivo e quantidade (etiquetas); produto, código, funcionário e observação (etiquetas não colocadas).
- **Tela:** cinco abas em Lançamentos, cada uma com formulário e lista dos últimos 30 dias.
- **Pendente:** o antigo tem "Vencidos sem troca (perda)" e "Avariados com troca", mas os campos completos não foram extraídos do código. Aguardam print dos formulários do antigo.
- **Etiquetas:** o campo de assinatura do antigo não foi copiado nesta versão.
- **Deploy:** commit no `main` e build concluído na Cloudflare Pages.
- **Teste de uso:** pendente de confirmação do usuário.
