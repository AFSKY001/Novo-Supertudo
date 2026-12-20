# Novo-Supertudo — Continuidade do projeto

Última atualização: 19/12/2026

## 1. Objetivo deste arquivo

Este documento registra as decisões aprovadas para o Novo-Supertudo e orienta a continuidade do design e do desenvolvimento. Deve ser consultado e atualizado a cada etapa relevante, evitando decisões contraditórias ou perda de contexto.

## 2. Repositório e limites do projeto

- Repositório: https://github.com/AFSKY001/Novo-Supertudo
- Branch principal conhecida: `main`.
- O repositório é separado do Super Tudo antigo e do Gestor de Visitas.
- Não alterar os outros repositórios nem seus dados sem autorização explícita.
- Não fazer alterações no Supabase até que a etapa correspondente seja planejada e aprovada.
- Não usar CircleCI nem Snyk.
- Não alterar o código do aplicativo nesta etapa de planejamento: sem telas, funcionalidades ou configurações novas até autorização expressa.
- Não afirmar que uma alteração foi publicada ou testada sem confirmação real.

## 3. Diretriz obrigatória para decisões de design

A partir de 19/12/2026, todas as decisões de design e experiência do Novo-Supertudo devem ser fundamentadas em pesquisa, evidências de usabilidade, documentação oficial e referências profissionais — não apenas na opinião do assistente.

### Hierarquia de referências

1. **Apple — referência prioritária:** Apple Human Interface Guidelines. Considerar clareza, consistência, hierarquia, simplicidade, feedback, acessibilidade, interação por toque e movimento.
   - https://developer.apple.com/design/human-interface-guidelines/
2. **Google — referência complementar:** Material Design 3. Considerar componentes, padrões de interação, acessibilidade e layouts adaptáveis.
   - https://m3.material.io/
3. **Pesquisa independente:** Nielsen Norman Group, Baymard Institute, estudos acadêmicos e testes de usabilidade relevantes.

As referências devem ser adaptadas ao contexto do Novo-Supertudo. Não copiar literalmente a interface da Apple ou do Google.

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

A proporção 60–30–10 pode ser usada como guia inicial, não como regra rígida. Cores semânticas de status e variações de luminosidade podem ser usadas quando necessárias para compreensão e acessibilidade.

### Aparência

- O aplicativo deve oferecer modo claro e modo escuro.
- A identidade deve permanecer reconhecível nos dois modos.
- O modo escuro não deve depender de preto absoluto; preservar contraste, hierarquia e conforto visual.
- Definir tokens e estados de cor de forma consistente quando a implementação começar.

### Tipografia

- Escolha aprovada: **opção C — compacta e funcional**.
- Família tipográfica aprovada: **Inter**.
- Priorizar leitura rápida, legibilidade e aproveitamento eficiente do espaço.

#### Escala tipográfica (aprovada)

| Uso | Tamanho aproximado |
|---|---|
| Títulos de página | 24 px |
| Títulos de seção | 18 px |
| Conteúdo | 14–16 px |
| Informações auxiliares | 12 px |

- Pesos: Regular 400, Medium 500 e Semibold 600.
- Escala compacta e funcional.

#### Espaçamento tipográfico (aprovado)

- Abordagem adaptativa baseada nas recomendações da Apple HIG e do Material Design 3.
- Títulos: aproximadamente 1,2× a fonte.
- Textos comuns: aproximadamente 1,5×.
- Listas compactas, sem prejudicar a leitura.
- Observações longas com espaçamento confortável.
- Prever ampliação de texto de até 200%, sem cortes ou sobreposições.

## 5. Estrutura de navegação aprovada

### Celular

Barra de navegação inferior com cinco itens, nesta ordem:

1. Painel
2. Rotina
3. Desemp. (abreviação de Desempenho)
4. Gestão
5. Ajustes

### Computador

Menu lateral expansível, com ícones e nomes dos destinos. Deve poder ser recolhido para liberar espaço.

### Tablet

Adaptação conforme o espaço disponível. Ainda precisa ser detalhada.

O padrão visual deve seguir a direção profissional e discreta definida para o projeto, com atenção especial às diretrizes da Apple e adaptação responsiva para web.

## 6. Conteúdo inicial das telas

- Inicialmente construir somente as telas-base e a estrutura de navegação.
- Não criar dados fictícios, indicadores inventados, gráficos de demonstração, funcionalidades simuladas ou conteúdo de exemplo sem autorização.
- Os menus devem permanecer sem conteúdo funcional até que o usuário defina e aprove cada etapa.
- O usuário adicionará o conteúdo posteriormente.

## 7. Decisões de interface aprovadas

### Organização do conteúdo — padrão híbrido (aprovado em 19/12/2026)

- Listas como padrão para tarefas, registros, históricos, informações operacionais e comparações.
- Cartões para agrupar informações relacionadas, apresentar resumos e indicadores quando houver justificativa.
- Não utilizar cartões apenas por estética.
- Cada componente deve ter uma função clara.

### Quantidade de informação — essencial primeiro (aprovado em 19/12/2026)

- Mostrar primeiro as informações mais importantes para a tarefa.
- Informações complementares podem aparecer em detalhes, expansões ou seções secundárias.
- Não esconder informações essenciais nem ações necessárias.

### Posicionamento das ações — junto ao conteúdo (aprovado em 19/12/2026)

- Adicionar próximo ao título ou à lista correspondente.
- Editar junto ao item correspondente.
- Salvar e confirmar próximos ao formulário ou tarefa.
- Excluir e cancelar visualmente diferenciados das ações principais.
- Ações secundárias podem ficar agrupadas em menus quando isso não prejudicar sua descoberta.
- Ações fixas na parte inferior podem ser usadas excepcionalmente em formulários longos ou fluxos que justifiquem.
- Não utilizar botões flutuantes indiscriminadamente.

### Formulários — rótulos e colunas (aprovados em 19/12/2026)

- Rótulos permanentes acima dos campos.
- Nunca depender exclusivamente de placeholders.
- Placeholders devem servir apenas como exemplos ou orientações.
- Erros devem aparecer próximos ao campo correspondente.
- Mensagens de erro devem explicar como corrigir.
- Evitar validações que interrompam desnecessariamente a digitação.
- Campos em uma coluna como padrão.
- Exceções justificadas para campos curtos e relacionados.

### Demais pontos a validar

- Painéis inferiores, diálogos e feedback de ações.
- Estados vazios, carregamento, erro e confirmação.
- Acessibilidade, contraste, áreas de toque e navegação por teclado.
- Movimento e animações, respeitando preferência por movimento reduzido.
- Comportamento consistente em modo claro e escuro.

Não considerar uma solução aprovada apenas por parecer bonita. A recomendação anterior de estilo minimalista funcional deve ser tratada como hipótese a validar, não como decisão fechada.

## 8. Preferências de trabalho e segurança

- Trabalhar de forma incremental, sem quebrar o que já estiver funcionando.
- Priorizar experiência mobile, mantendo excelente experiência no computador.
- O usuário utiliza principalmente celular e pode não conseguir testar em ambientes de prévia; explicar claramente o que foi alterado e como validar.
- Interface profissional, elegante, discreta e sem aparência genérica de aplicativo criado por IA.
- Atenção especial à acessibilidade, contraste, áreas de toque e desempenho.
- Não inventar resultados de testes nem afirmar que algo foi publicado sem confirmação real.
- Registrar em cada atualização: concluído, próxima etapa, decisões pendentes e checklist de validação.
- Não iniciar funcionalidades, dados de exemplo ou mudanças de infraestrutura sem autorização.

## 9. Estado atual e próximo passo

### Concluído — decisões aprovadas
- [x] Paleta Petróleo, jade e gelo.
- [x] Modos claro e escuro.
- [x] Tipografia compacta e funcional, com família Inter.
- [x] Escala tipográfica: títulos de página ~24 px, títulos de seção 18 px, conteúdo 14–16 px, auxiliares 12 px; pesos 400, 500 e 600.
- [x] Espaçamento tipográfico adaptativo (títulos ~1,2×, textos comuns ~1,5×) e prevista ampliação de texto até 200%.
- [x] Navegação inferior no celular com Painel, Rotina, Desemp., Gestão e Ajustes.
- [x] Menu lateral expansível e recolhível no computador.
- [x] Padrão híbrido de organização do conteúdo (listas por padrão, cartões quando justificados).
- [x] Conteúdo essencial primeiro.
- [x] Ações junto ao conteúdo.
- [x] Rótulos permanentes acima dos campos.
- [x] Campos em uma coluna como padrão, com exceções justificadas.
- [x] Apple como referência principal; Google como referência complementar.
- [x] Pesquisa e evidências como requisito para todas as decisões futuras.

### Etapa atual — ícones
- Pesquisa iniciada com Apple Human Interface Guidelines, Google Material Design e Material Symbols, e Nielsen Norman Group.
- **Recomendação pendente de aprovação (não aprovada):** opção B — ícones contornados quando inativos e preenchidos quando selecionados, sempre acompanhados de rótulos visíveis.

### Próximas decisões pendentes
1. Ícones da navegação (etapa atual; opção B pendente de aprovação).
2. Adaptação específica para tablets.
3. Painéis inferiores, diálogos e outras formas de interação.
4. Estados vazios, carregamento, erro e confirmação.
5. Animações e feedback visual.
6. Acessibilidade e validação final da experiência.

Ainda não há implementação de telas ou funcionalidades registrada neste documento.

### Instrução para continuidade

Retomar exatamente da etapa atual: **ícones da navegação**.

- Confirmar com o usuário se aprova a opção B; enquanto não houver aprovação, mantê-la apenas como recomendação.
- Apresentar as alternativas fundamentadas nas diretrizes da Apple, no Material Design e em fontes independentes, explicando impactos em celular e computador.
- Não avançar várias decisões de uma só vez.

### Checklist da etapa atual
- [ ] Revisar diretrizes oficiais da Apple e do Material Symbols aplicáveis a ícones de navegação.
- [ ] Comparar alternativas de ícones contornados, preenchidos e rótulos visíveis.
- [ ] Apresentar opções com evidências, limitações e referências.
- [ ] Aguardar aprovação do usuário antes de fechar a decisão.
