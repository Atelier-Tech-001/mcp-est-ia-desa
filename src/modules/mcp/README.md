MCP Module (Sprint 1) - Instrucciones

Este README describe cómo arrancar localmente el módulo MCP en modo desarrollo.

Requisitos:
- Node.js 18
- Docker / docker-compose (opcional para DB local)

Comandos rápidos:

1) Con PostgreSQL local (ej. via docker-compose.dev.yml)

docker-compose -f docker-compose.dev.yml up -d

2) Instalar dependencias y correr en modo dev

npm ci
npm run start:dev

3) Ejecutar tests

npm test

Notas:
- Las reglas se almacenarán en la tabla `mcp_rules` (migraciones pendientes).
- El pipeline CI se encuentra en `.github/workflows/est-ia-check.yml`.
- El Dockerfile está en la raíz y permite construir una imagen para pruebas locales.
