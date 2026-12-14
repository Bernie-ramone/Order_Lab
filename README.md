# Order_Lab

Proyecto de práctica para aprender desarrollo full-stack,
arquitectura de software y DevOps de manera incremental.

## Tecnologías

- ASP.NET Core
- Angular
- TypeScript
- Git

## Estructura del proyecto

```text
Order_Lab/
├── OrdersLab.slnx
├── README.md
└── src/
    ├── Orders.Api/
    └── orders-web/
```

## Ejecutar el backend

Desde la raíz del repositorio:

```powershell
cd src/Orders.Api
dotnet run --launch-profile https
```

API disponible en https://localhost:7181

## Ejecutar el frontend

En una segunda terminal, desde la raíz del repositorio:

```powershell
cd src/orders-web
npm ci
npm start -- --proxy-config proxy.conf.json
```

Aplicación disponible en http://localhost:4200

## Endpoints

| Método | Endpoint     | Descripción                |
| ------ | ------------ | -------------------------- |
| POST   | /orders      | Crear una orden            |
| GET    | /orders/{id} | Consultar una orden por ID |

## Funcionalidades actuales

- Creación de órdenes mediante la API.
- Consulta de órdenes por ID desde Angular.
- Comunicación entre Angular y ASP.NET Core mediante proxy.
- Almacenamiento de órdenes en memoria.

## Limitaciones actuales

Las órdenes se pierden al reiniciar la API.

## Roadmap

- [x] API REST con ASP.NET Core
- [x] Integración con Angular
- [ ] Entity Framework Core y SQL Server
- [ ] Docker Compose
- [ ] RabbitMQ
- [ ] Redis
- [ ] Pruebas automatizadas
- [ ] Azure DevOps Pipelines
- [ ] Kubernetes
