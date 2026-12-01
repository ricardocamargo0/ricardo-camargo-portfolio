# Estrutura do projeto

Mapa rápido para encontrar cada responsabilidade.

| Caminho | Responsabilidade |
| --- | --- |
| index.html | Documento HTML inicial e metadados |
| src/main.tsx | Inicialização do React |
| src/App.tsx | Estrutura e interações da página |
| src/data/portfolio.ts | Dados de projetos, tecnologias e navegação |
| src/styles.css | Aparência e responsividade |
| public/images/ | Imagens públicas do portfólio |
| docs/ | Diário e guias de manutenção |
| package.json | Dependências e comandos |
| vite.config.ts | Configuração do Vite |

## Caminho de execução
index.html → src/main.tsx → src/App.tsx → src/data/portfolio.ts

O CSS é importado no ponto de entrada e aplicado à página inteira.
