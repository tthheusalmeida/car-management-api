# Car Management API

API project for car management using Node.js 22, Express 5.10, and TypeScript.

Provides endpoints for managing cars, drivers, and usages, with integrated Swagger documentation.

## 📂 Table of Contents

- [📦 Project Structure](#project-structure)
- [⚙️ Setup](#setup)
- [📚 Dependencies](#dependencies)
  - [Runtime](#dependencies-runtime)
  - [Development](#dependencies-development)
- [🧪 Testing](#testing)
- [📄 API Documentation (Swagger)](#api-doc)
- [🚀 Available Routes](#routes)
  - [Cars](#routes-cars)
  - [Drivers](#routes-drivers)
  - [Usages](#routes-usages)
- [📝 Notes](#notes)

<a id="project-structure"></a>

## 📦 Project Structure

```md
src/
│
├─ config/
│ ├─ express.ts # Express app configuration
│ └─ swagger.ts # Swagger setup
│
├─ controllers/
│ ├─ base/ # BaseController & IBaseController
│ ├─ cars.controller.ts
│ ├─ drivers.controller.ts
│ └─ usages.controller.ts
│
├─ mock/ # Mock data for testing
│ ├─ cars.ts
│ ├─ drivers.ts
│ └─ usages.ts
│
├─ models/ # TypeScript models/interfaces
│ ├─ car.model.ts
│ ├─ driver.model.ts
│ └─ usage.model.ts
│
├─ routes/ # Express routes
│ ├─ cars.route.ts
│ ├─ drivers.route.ts
│ └─ usages.route.ts
│
├─ services/
│ ├─ base/ # BaseService & IBaseService
│ ├─ cars.service.ts
│ ├─ drivers.service.ts
│ └─ usage.service.ts
│
└─ setup/
└─ server/ # Server entrypoint and setup
└─ index.ts
```

<a id="setup"></a>

## ⚙️ Setup

1. Clone the repository:

```
git clone <repo-url>
cd car-management-api
```

2. Install dependencies:

```
npm install
```

3. Run the development server:

```
npm run dev
```

The server runs at `http://localhost:3000/api/v1`.

<a id="dependencies"></a>

## 📚 Dependencies

<a id="dependencies-runtime"></a>

### Runtime

- **express**: Web framework for building APIs.
- **dotenv**: Load environment variables from .env.
- **swagger-jsdoc**: Generate Swagger documentation from JSDoc comments.
- **swagger-ui-express**: Serve interactive Swagger UI.

<a id="dependencies-development"></a>

### Development

- **typescript**: TypeScript support.
- **ts-node**: Run TypeScript directly.
- **nodemon**: Auto-reload server on changes.
- **jest/ts-jest**: Testing framework for unit tests.
- **@types/**: TypeScript type definitions for dependencies.
- **prettier**: Code formatting.

<a id="testing"></a>

## 🧪 Testing

```
npm test
```

Tests use **mocked** responses to validate controllers without hitting a
real database.

<a id="api-doc"></a>

## 📄 API Documentation (Swagger)

Swagger is configured in src/config/swagger.ts and exposes an interactive UI:

- URL: `http://localhost:3000/api/v1/docs`
- Supports sending requests directly from the documentation.
- Automatically documents all cars, drivers, and usages routes with parameters, body schemas, and responses.

<a id="routes"></a>

## 🚀 Available Routes

<a id="routes-cars"></a>

### Cars

- POST /cars → Create a car
- GET /cars → List all cars
- GET /cars/:id → Get car by ID
- PUT /cars/:id → Update car
- DELETE /cars/:id → Remove car

<a id="routes-drivers"></a>

### Drivers

- POST /drivers → Create a driver
- GET /drivers → List drivers (supports filtering by name)
- GET /drivers/:id → Get driver by ID
- PUT /drivers/:id → Update driver
- DELETE /drivers/:id → Remove driver

<a id="routes-usages"></a>

### Usages

- POST /usages → Create a usage record
- GET /usages → List usages (supports filtering by driverId and carId)
- GET /usages/:id → Get usage by ID
- PUT /usages/:id/finish → Finish a usage

<a id="notes"></a>

## 📝 Notes

- **All** IDs are UUID strings
- Swagger UI allows testing **requests directly**.
- **Controllers** follow a BaseController pattern for reusability and consistent responses.
- **Services** follow a BaseServices pattern for reusability and consistent responses.

**PS:** To get the best experience with this project, I recommend to use **VS Code** with the following extensions:

- [EditorConfig for VS Code](https://marketplace.visualstudio.com/items?itemName=EditorConfig.EditorConfig)
- [Prettier - Code Formatter](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)

Then, configure **Prettier** as your default formatter:

1. Open VS Code settings (`⚙️` → `Settings`).
2. Search for **Editor: Default Formatter**.
3. Select **Prettier - Code Formatter** from the dropdown.
