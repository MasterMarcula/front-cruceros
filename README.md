
# ⚓ Bitácora de Cruceros

## Descripción del proyecto

Bitácora de Cruceros es una aplicación web full stack
orientada a la consulta, exploración y administración
de destinos turísticos de cruceros.

El proyecto permite descubrir diferentes puertos,
consultar información turística, conocer sus atracciones,
visualizar itinerarios, leer reseñas de viajeros y enviar
sugerencias de nuevos destinos.

También incluye un panel de administración que permite
crear, consultar, editar y eliminar destinos mediante
una API REST conectada a una base de datos MySQL.

Este proyecto ha sido desarrollado con fines académicos.

## Objetivos

- Desarrollar una aplicación web full stack.
- Integrar Astro con componentes interactivos de React.
- Implementar una API REST mediante Node.js y Express.
- Diseñar una base de datos relacional en MySQL.
- Implementar operaciones CRUD.
- Incorporar búsquedas, filtros y paginación.
- Validar formularios y gestionar errores.
- Aplicar buenas prácticas de desarrollo y seguridad.
- Generar una versión compilada de la aplicación.

## Tecnologías utilizadas

### Frontend

- HTML5
- CSS3
- JavaScript
- Astro 7.4.13
- React
- Leaflet
- React Leaflet
- OpenStreetMap
- Adaptador @astrojs/node 11.1.14
- Formspree: servicio externo para el envío de formularios.

### Backend

- Node.js 24.21.0
- Express
- MySQL2
- CORS
- Dotenv
- Nodemon 3.1.11

### Base de datos

- MySQL Server
- MySQL Workbench
- SQL

### Herramientas de desarrollo

- Visual Studio Code
- npm
- PowerShell
- Google Chrome

## Arquitectura del proyecto

La aplicación está organizada en tres capas:

1. Frontend: interfaz de usuario desarrollada
   con Astro y React.

2. Backend: servidor Node.js y Express encargado
   de gestionar las peticiones HTTP, las validaciones
   y la lógica de acceso a los datos.

3. Base de datos: sistema relacional MySQL encargado
   de almacenar la información de la aplicación.

El frontend se comunica con el backend mediante
peticiones HTTP y respuestas en formato JSON.

## Estructura del proyecto

    PROYECTO-CRUCEROS/
    ├── back-cruceros/
    │   ├── src/
    │   │   ├── config/
    │   │   ├── controladores/
    │   │   ├── middlewares/
    │   │   ├── rutas/
    │   │   └── app.js
    │   ├── .env.example
    │   ├── .gitignore
    │   ├── package.json
    │   └── package-lock.json
    │
    ├── front-cruceros/
    │   ├── public/
    │   ├── src/
    │   │   ├── components/
    │   │   ├── layouts/
    │   │   ├── pages/
    │   │   └── styles/
    │   ├── .env.example
    │   ├── .gitignore
    │   ├── astro.config.mjs
    │   ├── package.json
    │   └── package-lock.json
    │
    ├── database/
    │   └── bitacora_cruceros.sql
    │
    └── README.md

## Páginas de la aplicación

| Página | Ruta | Descripción |
|---|---|---|
| Inicio | / | Presentación del proyecto |
| Destinos | /destinos | Catálogo de destinos |
| Detalle | /destinos/:id | Información de un destino |
| Acerca de | /acerca | Historia, mapa y guía |
| Contacto | /contacto | Formulario de sugerencias |
| Administración | /admin | Gestión CRUD de destinos |

## Funcionalidades principales

### Página de inicio

- Presentación de la aplicación.
- Resumen del itinerario.
- Información general sobre los cruceros.
- Acceso al catálogo de destinos.

### Catálogo de destinos

- Consulta dinámica mediante la API REST.
- Búsqueda por texto.
- Filtrado por región.
- Filtrado por país.
- Ordenación por nombre y popularidad.
- Paginación de resultados.
- Estados de carga, error y ausencia de resultados.

### Detalle de destinos

- Información general del puerto.
- País y región.
- Duración de la escala.
- Índice de popularidad.
- Atracciones turísticas.
- Información sobre escalas.
- Reseñas y valoraciones de viajeros.

### Mapa interactivo

- Visualización mediante Leaflet.
- Cartografía de OpenStreetMap.
- Marcadores de los puertos.
- Representación ilustrativa del itinerario.
- Ventanas informativas.
- Enlaces a los detalles de los destinos.

### Formulario de contacto

- Envío de sugerencias de nuevos destinos.
- Validación de campos obligatorios.
- Validación del correo electrónico.
- Consentimiento para el tratamiento de datos.
- Almacenamiento de sugerencias en MySQL.
- Mensajes de confirmación y error.


## Integración con Formspree

El formulario de contacto utiliza Formspree como
servicio externo para gestionar el envío de
sugerencias de los usuarios.

### Características

- Envío mediante peticiones HTTP POST.
- Comunicación asíncrona mediante fetch.
- Validación de campos obligatorios.
- Validación del correo electrónico.
- Validación de la longitud del mensaje.
- Consentimiento para el tratamiento de datos.
- Mensajes de éxito y error.
- Limpieza automática del formulario.
- Bloqueo del botón durante el envío.
- Recepción de sugerencias por correo electrónico.

### Configuración

El archivo .env del frontend contiene las variables:

```env
PUBLIC_API_URL=http://localhost:3000/api/v1
PUBLIC_FORMSPREE_URL=https://formspree.io/f/meagnvgp
```

La primera variable permite la comunicación con
nuestra API REST.

La segunda establece el endpoint de Formspree.

### Funcionamiento

El componente FormularioContacto.jsx valida los
datos introducidos por el usuario y los envía
directamente a Formspree.

El formulario de contacto no realiza operaciones
de escritura en MySQL.

La tabla sugerencias y su endpoint REST se
conservan como parte de la arquitectura original,
aunque el formulario ya no los utiliza.

### Requisitos y limitaciones

- Conexión a Internet.
- Cuenta de Formspree configurada.
- Dirección de correo electrónico verificada.
- Disponibilidad y límites del servicio externo.

### Pruebas realizadas

Se ha comprobado correctamente el envío de datos,
la recepción de sugerencias en Formspree, la
recepción de correo electrónico y las validaciones
del formulario.


### Panel de administración

- Creación de destinos.
- Consulta de destinos.
- Edición de destinos.
- Eliminación lógica de destinos.
- Validación de los datos introducidos.
- Actualización dinámica del catálogo.

## Componentes React

| Componente | Función |
|---|---|
| ListaDestinos.jsx | Catálogo, búsqueda y filtros |
| DetalleDestino.jsx | Información de cada destino |
| AdminDestinos.jsx | Administración de destinos |
| MapaCrucero.jsx | Visualización del itinerario |
| FormularioContacto.jsx | Envío de sugerencias |

## Base de datos

Nombre de la base de datos:

    bitacora_cruceros

La base de datos está formada por siete tablas.

| Tabla | Descripción |
|---|---|
| regiones | Regiones geográficas |
| destinos | Puertos y destinos turísticos |
| atracciones | Atracciones de cada destino |
| barcos | Información de los cruceros |
| escalas | Itinerarios y horarios |
| resenas | Opiniones y valoraciones |
| sugerencias | Propuestas de nuevos destinos |

La base de datos utiliza claves primarias y claves
foráneas para establecer relaciones entre las entidades.

El archivo de exportación se encuentra en:

    database/bitacora_cruceros.sql


## Documentación de la API REST

La API REST permite la comunicación entre el frontend
y la base de datos mediante peticiones HTTP.

Las respuestas de la API utilizan el formato JSON.

### URL base

    http://localhost:3000/api/v1

### Endpoints disponibles

| Método | Endpoint | Descripción |
|---|---|---|
| GET | /destinos | Obtener destinos activos |
| GET | /destinos/:id | Obtener un destino |
| POST | /destinos | Crear un destino |
| PUT | /destinos/:id | Actualizar un destino |
| DELETE | /destinos/:id | Eliminar un destino |
| POST | /sugerencias | Registrar una sugerencia |

### GET /destinos

Devuelve un listado de destinos activos.

Permite realizar búsquedas, aplicar filtros,
ordenar los resultados y utilizar paginación.

#### Parámetros de consulta

| Parámetro | Tipo | Descripción |
|---|---|---|
| buscar | String | Búsqueda por texto |
| region | String | Filtrar por región |
| pais | String | Filtrar por país |
| orden | String | Ordenar resultados |
| page | Integer | Número de página |
| limit | Integer | Resultados por página |

#### Opciones de ordenación

| Valor | Descripción |
|---|---|
| popularidad | Mayor popularidad primero |
| popularidad_asc | Menor popularidad primero |
| nombre | Orden alfabético ascendente |
| nombre_desc | Orden alfabético descendente |

#### Ejemplos de peticiones

Obtener todos los destinos:

    GET /api/v1/destinos

Buscar Valencia:

    GET /api/v1/destinos?buscar=Valencia

Filtrar por país:

    GET /api/v1/destinos?pais=España

Ordenar por popularidad:

    GET /api/v1/destinos?orden=popularidad

Consultar la primera página con dos resultados:

    GET /api/v1/destinos?page=1&limit=2

#### Ejemplo ilustrativo de respuesta JSON

    {
      "data": [
        {
          "id": 1,
          "nombre": "Valencia",
          "pais": "España",
          "region": "Mediterraneo",
          "duracion_escala_hs": 8,
          "popularidad": 95
        }
      ],
      "paginación": {
        "page": 1,
        "limit": 1,
        "total": 4,
        "totalPages": 4,
        "hasNextPage": true,
        "hasPreviousPage": false
      }
    }

El ejemplo muestra una respuesta simplificada.
Los valores dependen de los registros existentes
en la base de datos.

### GET /destinos/:id

Devuelve la información detallada de un destino.

Incluye:

- Información general.
- País y región.
- Duración de la escala.
- Popularidad.
- Atracciones turísticas.
- Escalas del crucero.
- Reseñas de viajeros.

Ejemplo:

    GET /api/v1/destinos/1

Si el identificador no es válido, devuelve un
error HTTP 400.

Si el destino no existe o no está activo,
devuelve un error HTTP 404.

### POST /destinos

Permite crear un nuevo destino.

La petición debe incluir la cabecera:

    Content-Type: application/json

Ejemplo de cuerpo JSON:

    {
      "nombre": "Marsella",
      "pais": "Francia",
      "region_id": 1,
      "descripcion": "Ciudad portuaria francesa.",
      "imagen_url": "",
      "duracion_escala_hs": 8,
      "popularidad": 88
    }

El backend valida los datos antes de insertar
el registro en MySQL.

### PUT /destinos/:id

Permite actualizar un destino existente.

Ejemplo de petición:

    PUT /api/v1/destinos/5

Ejemplo de cuerpo JSON:

    {
      "nombre": "Marsella",
      "pais": "Francia",
      "region_id": 1,
      "descripcion": "Ciudad portuaria francesa.",
      "imagen_url": "",
      "duracion_escala_hs": 10,
      "popularidad": 95
    }

Se deben proporcionar los campos requeridos
por la validación del destino.

El identificador utilizado es ilustrativo y debe
corresponder a un destino existente.

### DELETE /destinos/:id

Permite realizar la eliminación lógica de un destino.

Ejemplo:

    DELETE /api/v1/destinos/5

El registro no se elimina físicamente de MySQL.
Se modifica el campo activo a false.

Los destinos inactivos dejan de aparecer
en el catálogo de la aplicación.

### POST /sugerencias

Permite registrar sugerencias de nuevos destinos
enviadas desde el formulario de contacto.

Ejemplo de cuerpo JSON:

    {
      "nombre": "Usuario de prueba",
      "email": "prueba@example.com",
      "destino": "Dubrovnik",
      "pais": "Croacia",
      "mensaje": "Recomiendo visitar su casco histórico.",
      "consentimiento": true
    }

Ejemplo ilustrativo de respuesta:

    {
      "message": "Sugerencia enviada correctamente.",
      "data": {
        "id": 1
      }
    }

Las sugerencias se almacenan en la tabla sugerencias.

No existe un endpoint público para consultar
las sugerencias, con el objetivo de evitar
la exposición de datos personales.

### Validaciones de la API

- Identificadores enteros positivos.
- Campos obligatorios.
- Región válida.
- Duración de escala positiva.
- Popularidad entre 0 y 100.
- URL de imagen HTTP o HTTPS, cuando se proporciona.
- Formato del correo electrónico.
- Longitud de los campos de sugerencias.
- Consentimiento obligatorio para las sugerencias.

### Códigos de estado HTTP

| Código | Significado |
|---|---|
| 200 | Petición realizada correctamente |
| 201 | Recurso creado correctamente |
| 400 | Petición o datos no válidos |
| 404 | Recurso o ruta no encontrados |
| 409 | Conflicto por registro duplicado |
| 500 | Error interno del servidor |

### Operaciones CRUD

| Operación | Método HTTP | Función |
|---|---|---|
| Create | POST | Crear registros |
| Read | GET | Consultar registros |
| Update | PUT | Actualizar registros |
| Delete | DELETE | Eliminar registros lógicamente |

La API utiliza consultas SQL parametrizadas
y middlewares para validar los datos y gestionar
los errores de forma centralizada.

Los endpoints de administración no incorporan
autenticación en esta versión académica.


## Instalación y ejecución del proyecto

### 1. Requisitos previos

Para ejecutar la aplicación es necesario disponer de:

- Node.js (versión utilizada: 24.21.0).
- npm.
- MySQL Server.
- MySQL Workbench.
- Un navegador web actualizado.
- Visual Studio Code (recomendado).
- Conexión a Internet para instalar dependencias
  y visualizar la cartografía de OpenStreetMap.

Las instrucciones siguientes están orientadas
a Windows y PowerShell.

### 2. Preparación del proyecto

Descomprimir el archivo ZIP de la entrega.

Abrir la carpeta PROYECTO-CRUCEROS
en Visual Studio Code.

### 3. Importación de la base de datos

1. Abrir MySQL Workbench.
2. Conectarse al servidor MySQL local.
3. Seleccionar Server > Data Import.
4. Seleccionar Import from Self-Contained File.
5. Seleccionar el archivo:

       database/bitacora_cruceros.sql

6. Pulsar Start Import.
7. Esperar a que termine la importación.
8. Actualizar el panel Schemas.

El archivo SQL incluye la estructura de la base
de datos y los registros de ejemplo.

La base de datos se llama:

    bitacora_cruceros

IMPORTANTE: realizar la importación en un entorno
nuevo. Si ya existe una base de datos con ese nombre,
realizar una copia de seguridad antes de importar.

Para verificar la instalación, ejecutar:

    USE bitacora_cruceros;
    SHOW TABLES;

Deben aparecer las siete tablas del proyecto.

### 4. Instalación del backend

Abrir una terminal PowerShell desde la carpeta
principal del proyecto.

Ejecutar:

    cd .\back-cruceros
    npm ci --include=prod --include=dev

El comando npm ci instala las dependencias
según el archivo package-lock.json.

### 5. Configuración del backend

Desde la carpeta back-cruceros, ejecutar:

    Copy-Item .env.example .env

Abrir el archivo .env generado y configurar
las variables de entorno:

    PORT=3000
    DB_HOST=localhost
    DB_PORT=3306
    DB_USER=root
    DB_PASSWORD=TU_PASSWORD
    DB_NAME=bitacora_cruceros
    FRONTEND_URL=http://localhost:4321

Sustituir TU_PASSWORD por la contraseña real
del usuario de MySQL.

Si se utiliza otro usuario de MySQL, modificar
también DB_USER.

El archivo .env contiene información privada
y no debe compartirse ni publicarse.

### 6. Ejecutar el backend

Para iniciar el servidor en modo desarrollo:

    npm run dev

Para iniciar el servidor sin Nodemon:

    npm start

El backend estará disponible en:

    http://localhost:3000

Para comprobar el funcionamiento de la API:

    http://localhost:3000/api/v1/destinos

El navegador debe mostrar una respuesta JSON
con los destinos disponibles.

Mantener esta terminal abierta.

### 7. Instalación del frontend

Abrir una segunda terminal PowerShell
desde la carpeta principal del proyecto.

Ejecutar:

    cd .\front-cruceros
    npm ci

### 8. Configuración del frontend

Desde la carpeta front-cruceros, ejecutar:

    Copy-Item .env.example .env

Comprobar que el archivo .env contiene:

    PUBLIC_API_URL=http://localhost:3000/api/v1

Esta variable indica la dirección de la API REST
que utilizará el frontend.

### 9. Ejecutar el frontend en modo desarrollo

Desde la carpeta front-cruceros, ejecutar:

    npm run dev

Abrir el navegador en:

    http://localhost:4321

El backend y MySQL deben permanecer activos
mientras se utiliza la aplicación.

### 10. Compilación del frontend

Para generar una versión compilada,
detener el servidor de desarrollo del frontend
pulsando Ctrl + C.

Desde la carpeta front-cruceros, ejecutar:

    npm run build

Astro generará automáticamente la carpeta:

    dist/

Esta carpeta contiene los archivos compilados
del cliente y del servidor.

### 11. Ejecutar la versión compilada

Desde PowerShell, dentro de front-cruceros,
ejecutar:

    $env:HOST = "127.0.0.1"
    $env:PORT = "4321"
    node .\dist\server\entry.mjs

Abrir el navegador en:

    http://localhost:4321

El backend debe estar ejecutándose en otra terminal
y el servidor MySQL debe permanecer activo.

Si se modifica PUBLIC_API_URL, será necesario
volver a compilar el frontend.

### 12. Direcciones de acceso

| Servicio | Dirección |
|---|---|
| Frontend | http://localhost:4321 |
| Backend | http://localhost:3000 |
| API REST | http://localhost:3000/api/v1 |
| Catálogo | http://localhost:4321/destinos |
| Administración | http://localhost:4321/admin |
| Contacto | http://localhost:4321/contacto |

### 13. Auditoría de dependencias

Desde la carpeta back-cruceros:

    npm audit

Para comprobar únicamente las dependencias
de producción del backend:

    npm audit --omit=dev

Desde la carpeta front-cruceros:

    npm audit

Las auditorías realizadas durante el desarrollo
no detectaron vulnerabilidades.

Los resultados pueden variar con el tiempo
debido a nuevas vulnerabilidades publicadas.

### 14. Solución de problemas frecuentes

| Problema | Posible solución |
|---|---|
| npm no se reconoce | Comprobar la instalación de Node.js |
| Failed to fetch | Comprobar que el backend está activo |
| Access denied for user | Revisar las credenciales de MySQL |
| Unknown database | Importar el archivo SQL |
| EADDRINUSE | Comprobar si el puerto está ocupado |
| Error CORS | Revisar FRONTEND_URL y la URL del navegador |
| El mapa no carga | Comprobar la conexión a Internet |
| Error al importar cookie | Verificar las dependencias con npm ci |

El proyecto incluye cookie 2.0.2 como dependencia
directa del frontend para garantizar la compatibilidad
con la versión de Astro utilizada en las pruebas.

No se recomienda modificar manualmente los archivos
generados dentro de dist ni actualizar dependencias
sin comprobar previamente su compatibilidad.


### Error ERR_MODULE_NOT_FOUND

Si Node.js no encuentra alguna dependencia,
como `cors`, comprobar que se está trabajando
en la carpeta correcta y ejecutar:

```powershell
npm ci --include=prod --include=dev
```

Comprobar las dependencias instaladas:

```powershell
npm list --depth=0
```

### Error EBUSY en Windows

Este error indica que algún archivo o directorio
está bloqueado por otro proceso.

1. Detener los servidores de desarrollo.
2. Cerrar completamente Visual Studio Code.
3. Abrir PowerShell desde Windows.
4. Acceder a la carpeta del frontend.
5. Eliminar únicamente la carpeta `node_modules`
   de ese frontend.
6. Ejecutar los siguientes comandos:

```powershell
npm cache verify
npm ci --include=prod --include=dev
```

Si el bloqueo persiste, reiniciar Windows
y repetir el procedimiento.

No eliminar el archivo `package-lock.json`
ni desactivar el antivirus.

### Verificación de instalación limpia

Se ha comprobado la instalación de las dependencias
del backend y del frontend desde una copia
independiente, el funcionamiento de las seis
páginas, la conexión con la base de datos existente,
la API REST y la compilación de producción.

La restauración independiente del archivo SQL
exportado no ha sido verificada.


### 15. Detener la aplicación

Para detener los servidores, pulsar Ctrl + C
en cada una de las terminales correspondientes
al frontend y al backend.

### 16. Consideraciones sobre la entrega

El proyecto se distribuye sin las carpetas
node_modules, dist y .astro.

Las dependencias pueden recuperarse mediante npm ci
y los archivos compilados mediante npm run build.

Se incluyen los archivos package-lock.json
para facilitar una instalación reproducible.

Los archivos .env originales no se incluyen
por motivos de seguridad.

En su lugar, se proporcionan archivos .env.example
con la configuración necesaria.

La aplicación está destinada a una ejecución local
y a una evaluación académica. No debe exponerse
directamente a Internet sin incorporar medidas
adicionales de seguridad.


## Seguridad y buenas prácticas

- Consultas SQL parametrizadas.
- Validación de datos en el frontend y backend.
- Validación de identificadores.
- Configuración de CORS.
- Gestión centralizada de errores HTTP.
- Variables de entorno para la configuración.
- Exclusión de credenciales mediante .gitignore.
- Archivos .env.example para facilitar la instalación.
- Auditoría de dependencias mediante npm audit.
- Eliminación lógica de destinos.

## Pruebas realizadas

Durante el desarrollo se han comprobado:

- Conexión con MySQL.
- Funcionamiento de la API REST.
- Operaciones CRUD.
- Búsqueda, filtros y paginación.
- Navegación entre páginas.
- Validación de formularios.
- Gestión de errores HTTP.
- Diseño adaptable a diferentes pantallas.
- Funcionamiento del mapa interactivo.
- Compilación del frontend.
- Ejecución de la versión compilada.
- Auditoría de dependencias.

Las auditorías finales de npm no detectaron
vulnerabilidades en las dependencias instaladas
en el entorno de desarrollo utilizado.

## Limitaciones y futuras mejoras

El proyecto está orientado a una ejecución local
y a una entrega académica.

Como futuras mejoras se proponen:

- Autenticación de administradores.
- Gestión de usuarios y permisos.
- Protección contra spam.
- Validaciones adicionales de datos.
- Publicación de reseñas por los usuarios.
- Incorporación de más destinos y cruceros.
- Generación dinámica de itinerarios.
- Despliegue seguro en un servidor público.

El mapa representa un itinerario ilustrativo,
no una ruta real de navegación marítima.

## Autor

- Nombre: Marcos Antonio Oliveros Carruyo
- Curso: Desarrollo Web FullStack
- Centro educativo: Neoland
- Año: 2026

## Estado del proyecto

Desarrollo funcional completado y versión compilada
verificada en un entorno local.

Proyecto desarrollado con fines académicos.
