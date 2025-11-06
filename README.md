# Task Progress API

API Rest para acompanhamento da progressão de realização de tarefas de casa.

## Funcionalidades
- Registro de pais e filhos
- Busca de pais e filhos
- Busca de dados de pais e filhos
- Registro de tarefas
- Registro de tarefas realizadas pelos filhos
- Consulta de progresso dos filhos
- Autenticação via JWT (pais e filhos)
- Documentação Swagger disponível em `/api-docs`

## Estrutura do Projeto
- `routes/` - Rotas da API
- `controllers/` - Lógica dos endpoints
- `service/` - Regras de negócio
- `model/` - Modelos e banco de dados em memória
- `resources/` - Documentação Swagger

## Como executar
1. Instale as dependências:
   ```powershell
   npm install
   ```
2. Inicie o servidor:
   ```powershell
   npm start
   ```
3. Acesse a documentação Swagger em [http://localhost:3000/api-docs](http://localhost:3000/api-docs)

## Autenticação
- Pais: login via `/api/auth/login/parent` (email e senha)
- Filhos: login via `/api/auth/login/child` (nome, parentId e senha)
- Use o token JWT retornado no header `Authorization: Bearer <token>` para acessar endpoints protegidos

## Observações
- Banco de dados em memória (os dados são perdidos ao reiniciar o servidor)
- Consulte o arquivo `resources/swagger.json` para detalhes dos endpoints e modelos de resposta
