# Novo-Supertudo — Continuidade do projeto

Última atualização: 20/12/2026

## 1. Objetivo deste arquivo

Este documento registra as decisões aprovadas para o Novo-Supertudo e orienta a continuidade do design e do desenvolvimento. Deve ser consultado e atualizado a cada etapa relevante, evitando decisões contraditórias ou perda de contexto.

## 2. Repositório, dados e limites do projeto

- Repositório: https://github.com/AFSKY001/Novo-Supertudo
- Branch principal: `main`. Após cada etapa, fazer commit na `main` e confirmar no GitHub que o commit chegou lá, informando o hash completo.
- O Novo-Supertudo é um projeto independente do Super Tudo antigo.
- Não alterar os outros repositórios nem seus dados sem autorização explícita.
- Supabase: o Novo-Supertudo usa o mesmo projeto Supabase do Gestor de Visitas, sem criar um terceiro projeto. Os IDs do projeto não são registrados neste arquivo, porque o repositório é público.
- Cada aplicativo terá suas próprias tabelas. Não compartilhar registros operacionais entre os dois aplicativos.
- Aplicar RLS nas tabelas, com isolamento por usuário via `auth.uid()`.
- Não modificar dados do Gestor de Visitas nem migrar dados sem autorização.
- Não alterar configurações globais de autenticação sem avaliar o impacto nos dois aplicativos.
- Nunca colocar a chave `service_role` ou secret key no frontend.
- O Super Tudo antigo tem projeto Supabase próprio e não deve sofrer alterações.
- O domínio do Novo-Supertudo ainda não foi definido. Depois da definição, será preciso configurar os Redirect URLs permitidos no Supabase.
- Não fazer alterações no Supabase até que a etapa correspondente seja planejada e aprovada.
- Não usar CircleCI nem Snyk. Preferir economizar execuções do GitHub Actions e não criar pipelines desnecessários.
- Não alterar o código do aplicativo nesta etapa de planejamento: sem telas, funcionalidades ou configurações novas até autorização expressa.
- Não afirmar que uma alteração foi publicada ou testada sem confirmação real.

## 3. Diretriz obrigatória para decisões de design

A partir de 19/12/2026, todas as decisões de design e experiência do Novo-Supertudo devem ser fundamentadas em pesquisa, evidências de usabilidade, documentação oficial e referências profissionais — não apenas na opinião do assistente.

### Hierarquia de referências

1. **Apple — referência prioritária:** Apple Human Interface Guidelines. Considerar clareza, consistência, hierarquia, simplicidade, feedback, acessibilidade, interação por toque e movimento.
   - https://developer.apple.com/design/human-interface-guidelines/
2. **Google — referência complementar:** Material Design 3. Considerar componentes, padrões de interação, acessibilidade e layouts adaptáveis.
   - https://m3.material.io/
3. **Pesquisa independente:** Nielsen Norman Group, Baymard Institute, estudos acadêmicos e testes reais de usabilidade.

As referências devem ser adaptadas ao contexto do supermercado e às tarefas reais dos usuários. Não copiar literalmente a interface da Apple ou do Google.

### Processo para cada decisão

- Pesquisar antes de recomendar.
- Apresentar as fontes e explicar o que elas realmente sustentam.
- Comparar alternativas, vantagens, limitações e efeitos no celular e no computador.
- Diferenciar evidência, convenção de design, hipótese e opinião.
- Não apresentar uma preferência pessoal como fato científico.
- Quando não houver evidência suficiente para declarar uma alternativa vencedora, explicar a incerteza e propor teste comparativo.
- Avançar uma decisão por vez e aguardar a aprovação do usuário antes de registrar qualquer decisão definitiva.
- Validar posteriormente com testes reais de usabilidade, acessibilidade e desempenho.

A meta é construir um produto profissional, consistente e fácil de usar — não apenas uma interface visualmente bonita.

## 4. Identidade visual aprovada

### Paleta principal — Petróleo, jade e gelo

| Papel | Cor | Código |
|---|---|---|
| Dominante | Gelo | `#F1F5F4` |
| Secundária | Petróleo | `#183B43` |
| Destaque | Jade | `#18A999` |

A proporção 60–30–10 serve como referência, não como regra rígida. Podem ser usadas variações de luminosidade e cores semânticas para estados, erros, alertas e confirmações.

### Aparência

- O aplicativo deve oferecer modo claro e modo escuro.
- A identidade deve permanecer reconhecível nos dois modos.
- O modo escuro não deve depender de preto absoluto; preservar contraste, hierarquia e conforto visual.
- Definir tokens e estados de cor de forma consistente quando a implementação começar.

### Personalidade visual

O aplicativo deve transmitir profissionalismo, elegância, organização, discrição, modernidade e eficiência.

Evitar: aparência genérica de aplicativos criados por IA, excesso de azul e gradientes, cartões desnecessários, sombras exageradas, elementos decorativos sem função, ícones aleatórios e interfaces visualmente carregadas.

### Tipografia

- Escolha aprovada: **opção C — compacta e funcional**.
- Família tipográfica aprovada: **Inter**.
- Motivos: feita para interfaces digitais, boa legibilidade em telas, variedade de pesos, boa apresentação de números e consistência entre plataformas.

#### Escala tipográfica (aprovada)

| Uso | Tamanho aproximado |
|---|---|
| Títulos de página | 24 px |
| Títulos de seção | 18 px |
| Conteúdo | 14–16 px |
| Informações auxiliares | 12 px |

- Pesos: Regular 400, Medium 500 e Semibold 600.
- Evitar excesso de variações tipográficas.
- Esses valores são pontos de partida e poderão ser ajustados conforme os testes.

#### Espaçamento tipográfico (aprovado)

- Abordagem adaptativa baseada nas recomendações da Apple HIG e do Material Design 3.
- Títulos: aproximadamente 1,2× a fonte.
- Textos comuns: aproximadamente 1,5×.
- Listas curtas: espaçamento compacto, preservando legibilidade.
- Observações longas: espaçamento confortável.
- Formulários: espaçamento suficiente para leitura e interação.
- Prever ampliação de texto de até 200%, sem cortes, sobreposições ou perda de funcionalidades.

## 5. Estrutura de navegação aprovada

### Celular

Barra de navegação inferior com cinco itens, nesta ordem:

1. Painel
2. Rotina
3. Desemp. (abreviação de Desempenho)
4. Gestão
5. Ajustes

Ícones e nomes devem permanecer visíveis. Aplica-se a telas compactas, com menos de 600 dp de largura.

### Computador — opção A aprovada, com recolhimento em opção B

Menu lateral expansível:

- Ícones acompanhados de nomes no estado expandido.
- Pode ser recolhido e expandido.
- No estado recolhido, cada item mostra o ícone com o nome abaixo, em coluna estreita, respeitando a regra de rótulos sempre visíveis (aprovada em 20/12/2026).
- Recolhido, libera espaço para o conteúdo. Expandido, facilita a identificação das áreas.

### Tablet — aprovado em 20/12/2026

- Telas médias e grandes (a partir de 600 dp de largura): usar o mesmo menu lateral do computador.
- Telas compactas (menos de 600 dp): manter a barra inferior de cinco itens.
- Justificativa: a documentação oficial do Android adapta a navegação à largura da janela, com barra inferior no celular e trilho lateral em telas grandes.

## 6. Conteúdo inicial das telas

- Inicialmente construir somente as telas-base e a estrutura de navegação.
- Não criar dados fictícios, indicadores inventados, gráficos de demonstração, funcionalidades simuladas ou conteúdo de exemplo sem autorização.
- Os menus devem permanecer sem conteúdo funcional até que o usuário defina e aprove cada etapa.
- O usuário adicionará o conteúdo posteriormente.

## 7. Decisões de interface aprovadas

### Organização do conteúdo — padrão híbrido (aprovado em 19/12/2026)

- Listas como padrão para tarefas, registros, históricos, informações operacionais, comparações e listagens de dados.
- Cartões para agrupar informações relacionadas, apresentar indicadores, exibir resumos e destacar informações importantes, quando realmente ajudarem.
- Não criar cartões apenas por estética.
- Cada componente deve ter uma função clara.

### Hierarquia das informações — essencial primeiro (aprovado em 19/12/2026)

- Mostrar primeiro as informações mais importantes para a tarefa.
- Evitar excesso de conteúdo simultâneo.
- Informações complementares em detalhes, expansões ou seções secundárias.
- Não esconder ações importantes nem informações essenciais.

### Posicionamento das ações — junto ao conteúdo (aprovado em 19/12/2026)

- Adicionar próximo ao título ou à lista correspondente.
- Editar junto ao item correspondente.
- Salvar e confirmar próximos ao formulário ou tarefa.
- Excluir e cancelar visualmente diferenciados das ações principais.
- Ações secundárias podem ficar agrupadas em menus quando isso não prejudicar sua descoberta.
- Botões fixos inferiores podem ser usados em situações justificadas, especialmente em formulários longos.
- Evitar botões flutuantes indiscriminadamente.

### Formulários (aprovados em 19/12/2026)

- Rótulos permanentes acima dos campos. Placeholders não substituem rótulos e servem apenas como exemplos ou orientações.
- Erros próximos ao campo correspondente, com mensagens que expliquem como corrigir.
- Evitar validações que interrompam desnecessariamente a digitação.
- Organização dos campos: **opção C aprovada** — uma coluna como padrão, com exceções justificadas.
  - No celular: preferir uma coluna.
  - No computador: campos curtos e diretamente relacionados podem ficar lado a lado; campos longos ocupam a largura inteira; descrições e observações têm espaço adequado.
  - Preservar sempre uma sequência lógica de leitura e preenchimento.

### Sistema de ícones (aprovado em 19/12/2026 e 20/12/2026)

- Estilo e estados — **opção B aprovada** (19/12/2026):
  - Ícones inativos: contornados (Outlined).
  - Ícones selecionados: preenchidos (Filled).
  - Rótulos de texto sempre visíveis.
- Família — **Material Symbols, estilo Outlined, aprovada** (20/12/2026), com o eixo de preenchimento usado para o item selecionado.
  - Motivos: família nativa do Android, usável também na web, e com eixos de peso e tamanho óptico para combinar com a Inter.
  - Nível de evidência: convenção e documentação oficial do Google. Não há teste de usabilidade comparando esta família com outras para a navegação do Novo-Supertudo.
- Tamanho e espessura — **aprovados** (20/12/2026):
  - Tamanho visual dos ícones: 24 dp.
  - Área de toque: 48×48 dp, com pelo menos 8 dp de espaço entre alvos.
  - Peso: 400, o valor padrão.
  - Tamanho óptico: automático.
- Rótulo sob o ícone — **aprovado com teste** (20/12/2026): 12 px, dentro da escala de informações auxiliares. Se algum dos nomes da barra inferior (Painel, Rotina, Desemp., Gestão, Ajustes) cortar ou ficar pequeno demais no celular, usar 14 px.
- Espaço entre ícone e rótulo: ainda não definido; definir em teste.
- Uma única família visual, com consistência entre celular, tablet e computador.
- Desenhos simples e reconhecíveis.
- Evitar emojis como ícones funcionais.

### Demais pontos a validar

- Painéis inferiores, diálogos e feedback de ações.
- Estados vazios, carregamento, erro e confirmação.
- Acessibilidade, contraste, áreas de toque e navegação por teclado.
- Movimento e animações, respeitando preferência por movimento reduzido.
- Comportamento consistente em modo claro e escuro.

Não considerar uma solução aprovada apenas por parecer bonita. A recomendação anterior de estilo minimalista funcional deve ser tratada como hipótese a validar, não como decisão fechada.

## 8. Preferências de trabalho e segurança

- O usuário utiliza principalmente celular **Android**. Instruções e entregas devem ser claras e práticas para esse uso.
- Trabalhar de forma incremental, sem quebrar o que já estiver funcionando.
- Priorizar experiência mobile, mantendo excelente experiência no computador.
- O usuário pode não conseguir testar em ambientes de prévia; explicar claramente o que foi alterado e como validar.
- Atenção especial à acessibilidade, contraste, áreas de toque e desempenho.
- Não inventar resultados de testes nem afirmar que algo foi publicado sem confirmação real.
- Registrar em cada atualização: concluído, próxima etapa, decisões pendentes e checklist de validação.
- Não avançar várias decisões de uma vez. Apresentar uma decisão por vez e aguardar aprovação.
- Não iniciar funcionalidades, dados de exemplo ou mudanças de infraestrutura sem autorização.
- Não começar a implementação antes de concluir o planejamento autorizado.

## 9. Estado atual e próximo passo

### Último commit confirmado

- `b43faea70962be35f01ea7bad993538129d21f0d`, na branch `main`.

### Concluído — decisões aprovadas
- [x] Identidade visual: paleta Petróleo, jade e gelo; modos claro e escuro.
- [x] Tipografia: Inter, escala compacta e espaçamento adaptativo; ampliação de texto até 200%.
- [x] Navegação mobile: barra inferior com Painel, Rotina, Desemp., Gestão e Ajustes, com ícones e nomes visíveis.
- [x] Navegação no computador: menu lateral expansível (opção A), com recolhimento mostrando ícone e nome (opção B).
- [x] Navegação em tablet: menu lateral em telas a partir de 600 dp; barra inferior abaixo disso.
- [x] Organização híbrida entre listas e cartões.
- [x] Essencial primeiro.
- [x] Ações junto ao conteúdo.
- [x] Rótulos permanentes nos formulários e uma coluna como padrão (opção C).
- [x] Sistema de ícones: contornados quando inativos, preenchidos quando selecionados, com rótulos visíveis (opção B).
- [x] Família de ícones: Material Symbols, estilo Outlined, com preenchimento no item selecionado.
- [x] Tamanho e espessura dos ícones: 24 dp, área de toque de 48 dp com 8 dp entre alvos, peso 400 e tamanho óptico automático.
- [x] Rótulo sob o ícone: 12 px, com teste e possível ajuste para 14 px.
- [x] Arquitetura Supabase compartilhada com tabelas separadas e RLS por usuário.

### Próximas decisões pendentes
1. Painéis inferiores, diálogos e outras formas de interação.
2. Estados vazios, carregamento, erro e confirmação.
3. Animações e feedback visual.
4. Acessibilidade e validação final da experiência.
5. Espaço entre ícone e rótulo (a definir em teste).

Ainda não há implementação de telas ou funcionalidades registrada neste documento.

### Instrução para continuidade

Retomar pela próxima decisão pendente: **painéis inferiores, diálogos e outras formas de interação**.

- Pesquisar primeiro as diretrizes da Apple, depois o Material Design 3 e fontes independentes.
- Apresentar alternativas fundamentadas, explicar impactos em celular e computador e aguardar a aprovação do usuário.
- Não avançar várias decisões de uma só vez.

### Checklist da próxima etapa
- [ ] Revisar as diretrizes da Apple e do Material Design 3 para painéis inferiores e diálogos.
- [ ] Comparar alternativas para confirmações e formas de interação em celular e computador.
- [ ] Apresentar opções com evidências, limitações e referências.
- [ ] Aguardar aprovação do usuário antes de fechar a decisão.
