# Novo-Supertudo — Continuidade do projeto

Última atualização: 20/12/2026

## 1. Objetivo do projeto

Criar uma nova versão do Super Tudo, com arquitetura moderna, interface profissional, boa experiência de uso e código sustentável.

O Novo-Supertudo é um projeto independente do Super Tudo antigo e não pretende apenas reproduzir o sistema anterior. A meta é aproveitar o que for útil e construir uma experiência melhor.

O sistema deve ser:
- Rápido e fácil de usar.
- Profissional e visualmente consistente.
- Adaptável a celulares, tablets e computadores.
- Seguro para vários usuários.
- Organizado para receber novas funcionalidades.
- Acessível, responsivo e fácil de manter.

O aplicativo atende exclusivamente ao supermercado do usuário. **Não haverá arquitetura multiempresa nem SaaS.**

Este documento consolida o planejamento aprovado com nove pacotes e os requisitos complementares de interação, arquitetura modular e auditoria preliminar.

**Status:** planejamento aprovado; atualização documental autorizada; **programação não autorizada**. Nenhuma funcionalidade descrita neste documento está implementada.

## 2. Repositório, dados e limites do projeto

- Repositório: https://github.com/AFSKY001/Novo-Supertudo
- Branch principal: `main`. Após cada etapa, fazer commit na `main` e confirmar no GitHub que o commit chegou lá, informando o hash completo.
- Arquivo obrigatório de continuidade: `CONTINUIDADE-NOVO-SUPERTUDO.md`, na raiz do repositório. Deve ser lido antes de qualquer trabalho e atualizado após cada etapa relevante.
- Não repetir decisões já tomadas; registrar apenas decisões novas.
- Não alterar outros repositórios nem seus dados sem autorização explícita.
- Não fazer auditoria de outros repositórios.
- Não usar CircleCI nem Snyk. Preferir economizar execuções do GitHub Actions e não criar pipelines desnecessários.
- Não modificar configurações de infraestrutura sem autorização.
- Não afirmar que algo foi testado, publicado ou alterado sem confirmação real.
- O Super Tudo antigo tem projeto Supabase próprio e não deve sofrer alterações.
- O repositório é público: IDs de projetos e chaves não são registrados neste arquivo.

### Limites da autorização atual

A atualização documental está autorizada. **Não está autorizado:**
- Criar ou alterar código, telas, componentes ou funcionalidades.
- Instalar dependências.
- Criar ou modificar tabelas, schemas, migrações ou políticas RLS.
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
- Avançar uma decisão por vez e aguardar aprovação.

## 6. Identidade visual e experiência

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
- Evitar excesso de azul e aparência genérica de aplicativo produzido por IA.
- Estética profissional, elegante, discreta e funcional.
- Evitar sombras exageradas, elementos decorativos sem função e ícones aleatórios.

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

**Rotina:** tarefas e atividades, responsáveis, prazos, acompanhamento, conclusões e histórico.

**Desemp.:** indicadores, resultados, produtividade, comparações, relatórios e análises por período, setor e outros filtros autorizados.

**Gestão:** cadastros, setores, equipes, registros, processos administrativos e organização dos dados.

**Ajustes:** usuários, cargos, permissões, organização, configurações e preferências.

Recursos compartilhados: pesquisa, filtros, histórico, comentários e menções, anexos, notificações, auditoria e exportação em PDF e Excel.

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

## 11. Inteligência integrada

**Fora do escopo inicial:** assistente conversacional. Não criar chatbot, tela de conversa com IA, botão de assistente, campo para perguntas à IA nem interface de chat.

A inteligência deve funcionar de forma discreta e proativa, dentro dos módulos.

### Modelo híbrido

- Regras programadas para cálculos, validações e situações previsíveis.
- IA para interpretação, identificação de padrões, análise de mudanças e recomendações, quando agregar valor.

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
- **Nenhuma sugestão executa alterações automaticamente.** Decisão e execução ficam com usuários autorizados.

### Arquitetura de IA e provedores (Pacote 9)

- Arquitetura **independente de provedor**: a troca de provedor de IA não exige reconstruir o aplicativo.
- **Gemini** como primeiro candidato para testes gratuitos.
- Testes sem contratação e sem cobrança automática.
- Nenhuma assinatura ou plano pago deve ser ativado sem aprovação expressa do usuário.

### Custos (pendente)

- Usar regras programadas sempre que forem suficientes.
- Acionar IA apenas quando agregar valor.
- Processar operações sensíveis no servidor.
- Registrar consumo e permitir controle administrativo.
- Não presumir gratuidade de API de IA. Prever funcionamento dos recursos baseados em regras, sem depender de IA.
- **Limites de custo ainda não definidos.**

## 12. Notificações e comunicação

Prever notificações no aplicativo, e-mail e push, para lembretes, atribuições, atrasos, conclusões, resumos, comentários, menções e anexos ou fotografias.

Permitir configurações individuais e administrativas.

## 13. Fluxos, dados e rastreabilidade

Fluxos previstos: cadastro rápido; edição protegida; atribuição de responsáveis; acompanhamento; conclusão; cancelamento; reabertura autorizada; exclusão conforme permissões.

O banco deve contemplar: a organização única (o supermercado), setores, usuários e vínculos, cargos, permissões, exceções individuais, alcance dos dados, tarefas e atividades, indicadores, registros de desempenho, comentários, anexos, notificações, preferências e auditoria. Relacionamentos devem preservar autoria, organização, setor, responsáveis e histórico.

Operações importantes devem registrar: usuário responsável, data e hora, operação realizada e valores anteriores e posteriores, quando aplicável.

O histórico de auditoria deve ser protegido contra alterações por usuários comuns.

## 14. Funcionamento, desempenho e proteção

- Aplicativo prioritariamente online.
- Rascunhos protegidos, sincronização pendente explícita e recuperação de alterações.
- Estados claros de carregamento e conexão.
- Confirmação real de salvamento: nunca apresentar uma gravação como concluída quando o servidor não confirmou.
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
- Tratamento adequado de dados enviados a provedores de IA.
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

1. Fundação: projeto, autenticação, organização, usuários, cargos, permissões, banco e segurança.
2. Estrutura principal: navegação, identidade visual, componentes compartilhados, Painel e configurações gerais.
3. Módulos operacionais: Rotina, Gestão e Desemp.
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

- `918528c46dca35840ba36084a2d17427ab94d278`, na branch `main`, que consolidou o planejamento de 20/12/2026.

### Planejamento aprovado

- **Nove pacotes de planejamento aprovados**, incluindo os ajustes acordados.
- Requisitos complementares de interação aprovados, com a regra de usar apenas os padrões que fizerem sentido para funcionalidades reais.
- Arquitetura modular aprovada, com organização única (o supermercado), sem multiempresa nem SaaS, e dados do Novo-Supertudo isolados em `novo_supertudo`.
- Auditoria preliminar de LGPD e CDC registrada como limitada à documentação.

### Pendências não fechadas

1. Nome do domínio do Novo-Supertudo e Redirect URLs no Supabase.
2. Limites de custo de IA.
3. Confirmação em teste do espaçamento de 4 dp entre ícone e rótulo.
4. Texto integral das diretrizes de diálogos, confirmações e exclusões do Pacote 9.
5. Validação final de acessibilidade em testes reais.
6. Escolha de framework e bibliotecas.
7. Correspondência final da numeração dos padrões de interação excluídos.
8. Validações jurídicas e operacionais listadas na seção 16.

### Próximo passo

Não há pesquisa de design aberta. As próximas etapas dependem de decisões do usuário: nome do domínio, limites de custo, texto integral do Pacote 9 e escolha de tecnologia. A programação só começa após autorização expressa.

### Histórico de decisões

- 19/12/2026: criação do documento e registro das primeiras decisões de design e navegação.
- 19/12/2026: consolidação do planejamento de identidade, tipografia, navegação, formulários e ações.
- 20/12/2026: aprovação dos ícones (Material Symbols Outlined, opção B), tamanho e espessura, menu lateral recolhido, tablet e rótulo de 12 px.
- 20/12/2026: consolidação do planejamento completo (pacotes 1 a 8) e correções de classificação.
- 20/12/2026: Pacote 9 (hospedagem gratuita durante o desenvolvimento, IA independente de provedor com Gemini para testes, espaçamento inicial de 4 dp, diálogos, estados vazios e animações).
- 20/12/2026: atualização documental de arquitetura modular, padrões de interação e auditoria preliminar de LGPD e CDC.
- 20/12/2026: definição da organização única (o supermercado), sem arquitetura multiempresa ou SaaS, com usuários, setores e registros vinculados a ela.

## 23. Checklist da próxima etapa

- [ ] Definir o nome do domínio do Novo-Supertudo.
- [ ] Definir os limites de custo de IA.
- [ ] Conferir o texto integral do Pacote 9 para diálogos, confirmações e exclusões.
- [ ] Escolher framework e bibliotecas após inspeção e validação.
- [ ] Aguardar autorização expressa antes de qualquer implementação.
