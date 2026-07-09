# Deploy no Coolify com Nixpacks

Este repositório agora usa Angular e continua preparado para deploy estático no Coolify usando `Nixpacks`.

## Arquivos de deploy

- `nixpacks.toml`
  Instala as dependências com `npm ci` e executa `npm run build`.
- `angular.json`
  Carrega os estilos globais da pasta `styles/` e copia o PDF da atividade para o build final.
- `.gitignore`
  Ignora `dist/`, `node_modules/` e cache local do Angular.

## Configuração recomendada no Coolify

1. `Build Pack`: `Nixpacks`
2. `Base Directory`: `/`
3. Ativar `Is it a static site?`
4. `Publish Directory`: `/dist/trabalho-dew/browser`

## Observações

- Como o site agora é Angular, o deploy precisa rodar `npm ci` antes do build.
- O PDF referenciado na página também entra no build final, então o link continua funcionando no deploy.
- Se você criar novos assets, coloque-os em `public/` ou adicione a origem em `angular.json`.
