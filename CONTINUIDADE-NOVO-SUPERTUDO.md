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

- Supabase compartilhado com o projeto do Gestor de Visitas. Não criar um terceiro projeto Supabase.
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
- Não criar um terceiro projeto Supabase.
- Não alterar tabelas, políticas, autenticação ou configurações globais do Gestor de Visitas sem autorização.

### Hospedagem e domínio (Pacote 9)

- Durante o desenvolvimento, usar **Cloudflare Pages gratuito**.
- Domínio próprio somente antes da publicação oficial.
- Cada aplicativo terá seu próprio domínio Cloudflare.
- Nome do domínio: ainda não definido. Depois da definição, configurar os Redirect URLs permitidos no Supabase.

### Escolha de tecnologia

- Framework e bibliotecas: **pendente**. A escolha depende de inspeção e validação antes da programação.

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

Barra inferior com cinco itens, nesta ordem: **Painel, Rotina, Desemp., Gestão, Ajustes**. Ícones e nomes sempre visíveis. Aplica-se a telas compactas, abaixo de 600 dp.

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

**Gestão:** cadastros, setores, equipes, registros, processos administrativos e organização dos dados.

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

- `c0574df1b7db6eddfb879e50c973e266b9e26267`, na branch `main`, que consolidou as decisões de organização única e o planejamento de 20/12/2026.
- Este documento não pode registrar o próprio SHA, porque o hash só existe após o commit que o grava. O commit que atualiza esta versão é informado no relatório da entrega e pode ser consultado no histórico da `main`.

### Controle de estado

- **Pesquisado:** referências de design da Apple HIG (consulta parcial, com as páginas em formato `.md`) e Material Design 3 (consulta incompleta, pois as páginas não foram verificáveis com a ferramenta usada); diagnóstico Supabase de 20/12/2026, registrado como histórico.
- **Auditado:** nada foi auditado integralmente. Há apenas o levantamento inicial informado no documento (seção 24), ainda não conferido em código, testes e documentação. Existência de código não comprova funcionamento.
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

### Próximo passo

A próxima etapa de documentação é a auditoria do módulo Painel do Super Tudo antigo, em modo somente leitura, seguida da classificação de cada recurso. As decisões dependem do usuário: nome do domínio, limites de custo, texto integral do Pacote 9 e escolha de tecnologia. A programação só começa após autorização expressa.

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

- [ ] Auditar o módulo Painel do Super Tudo antigo, em modo somente leitura, e classificar cada recurso.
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
