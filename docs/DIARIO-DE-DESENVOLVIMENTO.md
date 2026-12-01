# Diário de desenvolvimento — Portfólio Ricardo Camargo

> Minhas anotações sobre como o projeto foi pensado, organizado e construído. Quero registrar o que existe, para que serve cada parte e onde devo mexer quando quiser evoluir o site.

## 1. Objetivo
Construir um portfólio profissional para apresentar minha trajetória, tecnologias estudadas e projetos desenvolvidos. O site deve funcionar em computador e celular, ter identidade visual consistente e permitir que recrutadores acessem demonstrações e códigos.

## 2. Tecnologias utilizadas
- **React 19:** construção da interface com componentes e atualização baseada em estado.
- **TypeScript:** adiciona tipos ao JavaScript e ajuda a encontrar inconsistências.
- **Vite:** servidor local de desenvolvimento e ferramenta de build.
- **CSS:** cores, espaçamentos, tipografia e responsividade.
- **Lucide React:** biblioteca de ícones.
- **Git e GitHub:** histórico de alterações e hospedagem do código.
- **Vercel:** publicação do site, conforme integração com o GitHub.

## 3. Como a aplicação inicia
1. O navegador abre index.html.
2. O HTML carrega src/main.tsx.
3. main.tsx importa React, a página principal e o CSS.
4. O React monta a aplicação dentro do elemento com id root.
5. App.tsx apresenta as seções e consulta src/data/portfolio.ts.
6. styles.css controla a aparência em diferentes telas.

## 4. Organização de pastas
ricardo-camargo-portfolio/
├── docs/
│   ├── DIARIO-DE-DESENVOLVIMENTO.md
│   ├── ESTRUTURA-DO-PROJETO.md
│   └── GUIA-DE-MANUTENCAO.md
├── public/images/
│   ├── e-wallet-dashboard-preview.png
│   └── retro-arcade-preview.png
├── src/
│   ├── data/portfolio.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── styles.css
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
└── vite.config.ts

node_modules e dist são pastas geradas automaticamente. A primeira contém dependências e a segunda é recriada pelo build.

## 5. Responsabilidade de cada arquivo
- **index.html:** documento inicial, idioma, metadados e local de montagem do React.
- **package.json:** scripts, dependências e identificação do projeto.
- **package-lock.json:** versões exatas das dependências instaladas.
- **vite.config.ts:** configuração do Vite e plugin do React.
- **tsconfig.json:** regras de verificação do TypeScript.
- **.gitignore:** impede o envio de dependências, build e arquivos locais ao Git.
- **src/main.tsx:** ponto de entrada. Cria a raiz do React e renderiza a página.
- **src/App.tsx:** página principal; reúne cabeçalho, apresentação, sobre, tecnologias, projetos, trajetória, contato e rodapé. Controla menu mobile e expansão dos cards.
- **src/styles.css:** estilos globais, identidade visual, componentes, interações e regras responsivas.
- **src/data/portfolio.ts:** conteúdo separado da interface: projetos, tecnologias e navegação.
- **public/images/:** capturas exibidas nos cards, acessadas por caminhos iniciados em /images/.
- **docs/:** anotações e guias, sem misturar documentação com código executado.

## 6. Como os recursos funcionam
### Navegação
O menu usa links com âncoras, como #projetos. No celular, o estado menuOpen controla a abertura. Ao selecionar uma opção, o menu fecha.

### Seções
A estrutura usa elementos semânticos como header, main, section, nav e footer. Isso deixa o HTML mais compreensível e ajuda na acessibilidade.

### Tecnologias
A seção percorre o array technologies. Para adicionar uma tecnologia, basta acrescentar um objeto com nome e grupo no arquivo de dados.

### Cards de projetos
A lista é criada com projects.map(). Cada objeto possui texto, tecnologias, links, imagem e detalhes técnicos. O tipo Project define os campos necessários e ajuda o TypeScript a validar novos cadastros.

### Expansão
A variável expandedProject guarda o número do card aberto. O clique altera o estado e o React atualiza a tela. A área expandida apresenta tecnologias e boas práticas de segurança.

### Responsividade
O CSS usa media queries para adaptar o layout a tablets e celulares. Também respeita a preferência do sistema por movimento reduzido.

## 7. Como executar
Requisitos: Node.js compatível com a versão do Vite e npm.

```bash
npm install
npm run dev
```
O terminal informa o endereço local, normalmente http://localhost:5173.

Para verificar a compilação: `npm run build`.
Para visualizar a versão de produção localmente: `npm run preview`.

## 8. O que aprendi
- Separar conteúdo da interface facilita a manutenção.
- Tipos ajudam a entender quais informações cada projeto precisa.
- O estado do React atualiza a interface sem manipular o HTML diretamente.
- CSS responsivo mantém a experiência em telas diferentes.
- Documentar decisões ajuda outra pessoa (ou eu no futuro) a entender as escolhas.

## 9. Próximas melhorias
- Extrair seções do App.tsx para componentes menores conforme a página crescer.
- Criar testes automatizados para navegação e expansão dos cards.
- Testar acessibilidade com teclado e leitor de tela.
- Adicionar projetos seguindo o tipo Project e incluindo imagem em public/images/.

---
Registro de estudo do projeto — Ricardo Camargo.
