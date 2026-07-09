# Deploy no Coolify com Nixpacks

Este repositório agora usa Angular e continua preparado para deploy estático no Coolify usando `Nixpacks`.

## Arquivos de deploy

- `nixpacks.toml`
  Fixa uma revisão do `nixpkgs` com Node compatível com Angular 21, instala as dependências com `npm ci` e executa `npm run build`.
- `angular.json`
  Carrega os estilos globais da pasta `styles/` e copia o PDF da atividade para o build final.
- `package.json`
  Declara a faixa de Node exigida pelo Angular.
- `.gitignore`
  Ignora `dist/`, `node_modules/` e cache local do Angular.

## Configuração recomendada no Coolify

1. `Build Pack`: `Nixpacks`
2. `Base Directory`: `/`
3. Ativar `Is it a static site?`
4. `Publish Directory`: `/dist/trabalho-dew/browser`

## Observações

- Como o site agora é Angular, o deploy precisa rodar `npm ci` antes do build.
- O Angular 21 exige Node `20.19+`, `22.12+` ou `24+`. O Coolify estava gerando Node `22.11.0` quando `NIXPACKS_NODE_VERSION=22`, por isso o `nixpacks.toml` fixa uma revisão do `nixpkgs` mais nova.
- O PDF referenciado na página também entra no build final, então o link continua funcionando no deploy.
- Se você criar novos assets, coloque-os em `public/` ou adicione a origem em `angular.json`.
