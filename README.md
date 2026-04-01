# Dashboard Temp 1

## Enlaces principales

- Backend: [Ver aqui](https://github.com/RakonaDev/dashboard)

## Descripcion

Dashboard administrativo construido con Angular 20. El proyecto esta organizado para separar reglas globales, modulos funcionales, layouts reutilizables y componentes compartidos, facilitando escalabilidad y mantenimiento.

## Arquitectura usada

Este frontend usa una arquitectura combinada de tipo feature-first + core/shared + atomic design.

### 1. Feature-first

Las funcionalidades del negocio viven agrupadas por dominio dentro de `src/app/features`, por ejemplo:

- `features/auth`
- `features/dashboard`
- `features/products`

Esto permite que cada modulo tenga su propia logica, vistas y acceso a datos sin mezclar responsabilidades con otras areas.

### 2. Core / Shared / Layouts

La aplicacion separa responsabilidades transversales en carpetas dedicadas:

- `core`: configuracion global, rutas, cache HTTP e infraestructura comun.
- `shared`: componentes reutilizables, utilidades y piezas UI.
- `layouts`: estructuras visuales base como dashboard, sidebar y header.
- `pages`: vistas puntuales o modulos especiales fuera del flujo principal.

### 3. Atomic Design en UI

Dentro de `shared/ui` se usa una organizacion inspirada en Atomic Design:

- `atoms`
- `molecules`
- `organism`
- `templates`

Esto ayuda a construir interfaces reutilizables, consistentes y faciles de evolucionar.

### 4. Standalone Components + rutas componibles

La app usa componentes standalone y definicion de rutas desacoplada:

- composicion central en `app.routes.ts`
- rutas segmentadas en `core/routes`
- carga diferida mediante `loadComponent(...)`

Con esto se mejora la modularidad y se reduce el acoplamiento entre pantallas.

### 5. Capa de acceso a datos

En modulos como autenticacion se usa una separacion tipo data-access:

- servicios para consumo de API
- modelos tipados
- interceptores HTTP
- manejo de sesion

Ejemplo: `features/auth/data-access` concentra la comunicacion con backend y la logica de sesion.

### 6. Infraestructura de cliente

El proyecto ya incorpora capacidades modernas de Angular:

- `signals` para estado local reactivo
- `ChangeDetectionStrategy.OnPush`
- `provideHttpClient` con interceptores de autenticacion y cache
- SSR e hidratacion con Angular SSR
- configuracion global desde `app.config.ts`

## Estructura principal

```text
src/app/
	core/            # configuracion, rutas, cache, infraestructura
	features/        # modulos funcionales por dominio
	layouts/         # estructuras base de pantalla
	pages/           # paginas independientes o especiales
	shared/          # componentes reutilizables, UI y utilidades
```

## Stack principal

- Angular 20
- TypeScript
- Angular Router
- Angular SSR
- RxJS
- PrimeNG
- Nebular
- AG Grid
- Express para servidor SSR

## Metodologia de trabajo

El proyecto se esta trabajando con Scrum.

Se toma como base un flujo iterativo por sprint, con enfoque en:

- planificacion de entregables por sprint
- seguimiento continuo del avance
- priorizacion de backlog
- revision incremental de funcionalidades
- mejora continua del producto y del proceso

## Ejecucion local

### Instalar dependencias

```bash
pnpm install
```

### Levantar el frontend

```bash
pnpm start
```

La aplicacion quedara disponible en [http://localhost:4200](http://localhost:4200).

### Ejecutar pruebas

```bash
pnpm test
```

### Generar build

```bash
pnpm build
```

## Integracion con backend

El frontend consume actualmente la API configurada en:

```text
http://localhost:8083/api
```

La configuracion base se inyecta desde la aplicacion y el login utiliza el endpoint:

```text
POST /v1/auth/login
```

## Objetivo de la organizacion tecnica

Esta arquitectura busca:

- escalar nuevas funcionalidades sin desordenar la base del proyecto
- reutilizar componentes UI de forma consistente
- centralizar configuracion e infraestructura comun
- separar layout, negocio y acceso a datos
- facilitar mantenimiento, pruebas y evolucion del sistema
