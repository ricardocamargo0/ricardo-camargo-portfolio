# Guia de manutenção

## Adicionar um projeto
1. Abra src/data/portfolio.ts.
2. Localize o array projects.
3. Copie um dos objetos existentes e cole uma nova entrada.
4. Atualize number, name, category e description.
5. Preencha stack com as tecnologias utilizadas.
6. Explique cada tecnologia em technologyDetails.
7. Registre em securityDetails apenas medidas realmente implementadas.
8. Informe o repositório em href e a demonstração em demoHref.
9. Coloque a captura em public/images/ e informe o caminho em previewImage.
10. Descreva a imagem em previewAlt e use um number único.

O card é criado automaticamente por projects.map() em App.tsx. Não é necessário copiar o HTML do card.

## Adicionar uma tecnologia
No array technologies, acrescente um objeto:

```ts
{ name: "Nome da tecnologia", group: "Frontend" }
```

Use grupos coerentes, como Frontend, Backend, Dados ou Ferramentas.

## Alterar textos e links
Os dados dos cards e da seção de tecnologias ficam em src/data/portfolio.ts. Os textos institucionais das seções ainda ficam no JSX de src/App.tsx.

## Alterar aparência
Edite src/styles.css. Antes de remover regras antigas, confira se elas são sobrescritas por regras mais abaixo. As últimas seções do arquivo contêm ajustes incrementais feitos durante a evolução dos cards.

## Conferência antes de publicar
```bash
npm run build
git diff --check
git status --short
```

Depois da conferência visual, registre as mudanças com Git e envie para o repositório remoto. A publicação na Vercel depende da integração configurada com o GitHub.
