# ShipNow API — Pre-entrega Módulo 6 (Testing funcional)

API backend de **ShipNow** desarrollada con Node.js, Express y MongoDB/Mongoose, con sistema de logging estructurado mediante Winston, documentación interactiva con **Swagger UI** en `/api/docs` y suite de pruebas funcionales con **Mocha**, **Chai** y **Supertest**.

## Requisitos previos

- Node.js (versión 18 o superior recomendada)
- Cuenta o instancia de MongoDB (por ejemplo, MongoDB Atlas)
- Archivo `.env` configurado a partir de `.env.example`

## Variables de entorno

Crea un archivo `.env` en la raíz del proyecto con las siguientes variables:

```env
PORT=8080
MONGODB_URI=mongodb+srv://<usuario>:<password>@<cluster>.mongodb.net/shipnow?retryWrites=true&w=majority
TEST_MONGODB_URI=mongodb+srv://<usuario>:<password>@<cluster>.mongodb.net/shipnow_test?retryWrites=true&w=majority
NODE_ENV=development