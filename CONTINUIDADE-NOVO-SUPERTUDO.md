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
- Avançar por etapas e aguardar a aprovação do usuário nas escolhas de design.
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
- Priorizar leitura rápida, legibilidade e aproveitamento eficiente do espaço.
- A fonte concreta e seus pesos devem ser escolhidos com base em legibilidade, suporte técnico e testes; a escolha da categoria tipográfica não define automaticamente uma família de fonte.

## 5. Estrutura de navegação aprovada

Manter a navegação inferior com cinco itens, nesta ordem:

1. Painel
2. Rotina
3. Desemp. (abreviação de Desempenho)
4. Gestão
5. Ajustes

O padrão visual deve seguir a direção profissional e discreta definida para o projeto, com atenção especial às diretrizes da Apple e adaptação responsiva para web.

## 6. Conteúdo inicial das telas

- Inicialmente construir somente as telas-base e a estrutura de navegação.
- Não inserir dados fictícios, indicadores inventados, gráficos de demonstração ou funcionalidades simuladas.
- Os menus devem permanecer sem conteúdo funcional até que o usuário defina e aprove cada etapa.
- O usuário adicionará o conteúdo posteriormente.

## 7. Direção de interface a pesquisar e validar

Não considerar uma solução aprovada apenas por parecer bonita. Investigar e validar:
- Cartões versus listas, conforme a tarefa e a densidade de informação.
- Navegação inferior no celular e alternativa adequada no computador.
- Hierarquia tipográfica e densidade de informação.
- Formulários compactos e redução de digitação.
- Painéis inferiores, diálogos e feedback de ações.
- Estados vazios, carregamento, erro e confirmação.
- Acessibilidade, contraste, áreas de toque e navegação por teclado.
- Movimento e animações, respeitando preferência por movimento reduzido.
- Comportamento consistente em modo claro e escuro.

A decisão sobre cartões ainda não foi formalmente aprovada. A recomendação anterior de estilo minimalista funcional deve ser tratada como hipótese a validar, não como decisão fechada.

## 8. Preferências de trabalho e segurança

- Trabalhar de forma incremental, sem quebrar o que já estiver funcionando.
- Priorizar experiência mobile, sem negligenciar computador.
- O usuário utiliza principalmente celular e pode não conseguir testar em ambientes de prévia; explicar claramente o que foi alterado e como validar.
- Não inventar resultados de testes.
- Registrar em cada atualização: concluído, próxima etapa, decisões pendentes e checklist de validação.
- Não iniciar funcionalidades, dados de exemplo ou mudanças de infraestrutura sem autorização.

## 9. Estado atual e próximo passo

### Concluído — decisões aprovadas
- Paleta Petróleo, jade e gelo.
- Modos claro e escuro.
- Tipografia compacta e funcional.
- Navegação inferior com Painel, Rotina, Desemp., Gestão e Ajustes.
- Apple como referência principal; Google como referência complementar.
- Pesquisa e evidências como requisito para todas as decisões futuras.

### Pendente
- Definir, com pesquisa e justificativa, o padrão de cartões/listas e a linguagem dos componentes.
- Continuar as escolhas visuais uma etapa por vez.
- Ainda não há implementação de telas ou funcionalidades registrada neste documento.

### Checklist da próxima etapa
- [ ] Pesquisar diretrizes oficiais da Apple aplicáveis a navegação, componentes e layout.
- [ ] Comparar com Material Design 3 e padrões web responsivos.
- [ ] Apresentar opções com evidências, limitações e referências.
- [ ] Aguardar aprovação do usuário antes de fechar a decisão.
