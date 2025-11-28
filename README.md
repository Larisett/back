# Backend (Express + MongoDB)
## Setup
1. Copy `.env.example` to `.env` and set `MONGO_URI`.
2. Install dependencies:
   ```
   npm install
   ```
3. Start server:
   ```
   npm start
   ```
## Endpoints
- POST /equipamentos
  - Accepts multipart/form-data with fields:
    - titulo, descricao, local, laboratorio, dataHora
    - file field 'foto' (optional)
  - or application/json with fotoBase64 (base64 string)
- GET /equipamentos
