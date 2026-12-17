# Ionic Componentes

[![Ionic](https://img.shields.io/badge/Ionic-Framework-3880FF?logo=ionic&logoColor=white)](https://ionicframework.com/)
[![Angular](https://img.shields.io/badge/Angular-Framework-DD0031?logo=angular&logoColor=white)](https://angular.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](#licencia)

Proyecto de ejemplo y aprendizaje para construir interfaces móviles con **Ionic** y **Angular**. Reúne componentes, patrones de navegación y ejemplos de interfaz listos para servir como referencia en el desarrollo de aplicaciones híbridas y PWA.

## Descripción

`ionic-componentes` es un repositorio práctico pensado para explorar el ecosistema de componentes de Ionic: desde elementos básicos de formulario hasta patrones de navegación y maquetación responsive. Sirve como base para experimentar, reutilizar fragmentos de código y entender cómo se combinan las piezas de una aplicación Ionic moderna.

El objetivo principal es disponer de un catálogo claro de ejemplos que pueda consultarse rápidamente y adaptarse a nuevos proyectos.

## Características

- Ejemplos de componentes de interfaz con Ionic.
- Estructura basada en Angular y TypeScript.
- Estilos con SCSS y variables de tema de Ionic.
- Diseño responsive para móvil, tablet y escritorio.
- Navegación mediante rutas y componentes de Ionic.
- Código organizado para facilitar su lectura y reutilización.
- Base ideal para prototipos, pruebas de concepto y aprendizaje.

## Tecnologías

| Tecnología | Uso |
|---|---|
| Ionic Framework | Componentes de interfaz y navegación |
| Angular | Estructura de la aplicación y enrutado |
| TypeScript | Lógica y tipado |
| SCSS | Estilos y personalización del tema |
| Capacitor | Empaquetado opcional para iOS y Android |
| Node.js y npm | Entorno de desarrollo y dependencias |

## Requisitos previos

Antes de ejecutar el proyecto, asegúrate de tener instalado:

- Node.js 18 o superior.
- npm 9 o superior.
- Ionic CLI, recomendado para tareas de desarrollo.
- Un navegador moderno.
- Opcional: Android Studio o Xcode para ejecutar en dispositivos móviles.

Instalación de las herramientas globales:

```bash
npm install -g @ionic/cli
```

Comprueba las versiones instaladas:

```bash
node --version
npm --version
ionic --version
```

## Instalación

1. Clona el repositorio:

```bash
git clone https://github.com/jsersan/ionic-componentes.git
```

2. Accede al directorio del proyecto:

```bash
cd ionic-componentes
```

3. Instala las dependencias:

```bash
npm install
```

4. Inicia el servidor de desarrollo:

```bash
ionic serve
```

La aplicación estará disponible por defecto en `http://localhost:8100`.

También puedes usar el script de Angular si el proyecto lo tiene configurado:

```bash
npm start
```

## Scripts disponibles

Los scripts pueden variar según la configuración del repositorio. Los más habituales en un proyecto Ionic con Angular son:

| Comando | Descripción |
|---|---|
| `ionic serve` | Inicia el servidor de desarrollo con recarga en caliente |
| `npm start` | Ejecuta el servidor de desarrollo mediante npm |
| `npm run build` | Genera la versión de producción |
| `npm test` | Ejecuta las pruebas unitarias |
| `npm run lint` | Analiza el código con el linter |
| `ionic build` | Compila la aplicación con Ionic CLI |

## Ejecución en dispositivos

### Android

```bash
ionic cap add android
ionic cap sync android
ionic cap open android
```

### iOS

Requiere macOS y Xcode:

```bash
ionic cap add ios
ionic cap sync ios
ionic cap open ios
```

Si el proyecto no utiliza Capacitor, estos pasos pueden omitirse o adaptarse a la herramienta de empaquetado configurada.

## Estructura del proyecto

La organización habitual de una aplicación Ionic con Angular es la siguiente:

```text
ionic-componentes/
├── src/
│   ├── app/
│   │   ├── components/       # Componentes reutilizables
│   │   ├── pages/            # Páginas y vistas de la aplicación
│   │   ├── services/         # Servicios y lógica compartida
│   │   ├── app.component.ts  # Componente raíz
│   │   ├── app.module.ts     # Módulo principal, si aplica
│   │   └── app-routing.module.ts
│   ├── assets/               # Imágenes, fuentes y recursos estáticos
│   ├── theme/                # Variables y estilos globales
│   ├── global.scss           # Estilos globales
│   ├── index.html            # Documento HTML principal
│   └── main.ts               # Punto de entrada
├── android/                  # Proyecto Android, si existe
├── ios/                      # Proyecto iOS, si existe
├── capacitor.config.ts       # Configuración de Capacitor
├── angular.json              # Configuración de Angular CLI
├── ionic.config.json         # Configuración de Ionic
├── package.json              # Dependencias y scripts
└── README.md
```

La estructura exacta puede variar en función de la versión de Ionic y del enfoque utilizado, con módulos o con componentes standalone.

## Uso de los componentes

Los componentes de Ionic se utilizan como etiquetas HTML dentro de las plantillas de Angular. Un ejemplo básico con una tarjeta y un botón:

```html
<ion-card>
  <ion-card-header>
    <ion-card-title>Mi componente</ion-card-title>
  </ion-card-header>

  <ion-card-content>
    Contenido de ejemplo construido con Ionic.
  </ion-card-content>
</ion-card>

<ion-button expand="block" (click)="mostrarMensaje()">
  Aceptar
</ion-button>
```

Y su lógica asociada en el componente:

```ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-ejemplo',
  templateUrl: './ejemplo.component.html',
  styleUrls: ['./ejemplo.component.scss'],
})
export class EjemploComponent {
  mostrarMensaje(): void {
    console.log('Botón pulsado');
  }
}
```

## Personalización del tema

Ionic permite modificar colores, tipografías y estilos globales desde `src/theme/variables.scss` y `src/global.scss`. Un ejemplo de variables de color:

```scss
:root {
  --ion-color-primary: #3880ff;
  --ion-color-secondary: #3dc2ff;
  --ion-color-success: #2dd36f;
  --ion-color-warning: #ffc409;
  --ion-color-danger: #eb445a;
}
```

Para aplicar un color a un componente:

```html
<ion-button color="primary">Primario</ion-button>
<ion-button color="danger">Peligro</ion-button>
```

## Componentes de Ionic incluidos como referencia

Entre los componentes que suelen formar parte de este tipo de proyecto se encuentran:

- `ion-button`, `ion-icon` y `ion-badge` para acciones e indicadores.
- `ion-card`, `ion-list` y `ion-item` para organizar contenido.
- `ion-input`, `ion-select`, `ion-checkbox`, `ion-radio` y `ion-toggle` para formularios.
- `ion-modal`, `ion-alert`, `ion-toast` y `ion-action-sheet` para interacción.
- `ion-tabs`, `ion-menu` y `ion-router-outlet` para navegación.
- `ion-grid`, `ion-row` y `ion-col` para maquetación responsive.
- `ion-slides` o `swiper` para contenido deslizable, según la versión.

Consulta la documentación oficial de [componentes de Ionic](https://ionicframework.com/docs/components) para ver la API completa y los ejemplos actualizados.

## Buenas prácticas

- Mantén los componentes pequeños y con una responsabilidad clara.
- Reutiliza estilos y variables del tema en lugar de duplicar CSS.
- Utiliza componentes standalone o módulos de forma coherente en todo el proyecto.
- Comprueba la interfaz en varios tamaños de pantalla.
- Ejecuta el linter y las pruebas antes de enviar cambios.
- No incluyas credenciales ni claves privadas en el repositorio.

## Solución de problemas

### El comando `ionic` no se reconoce

Instala Ionic CLI de forma global y vuelve a abrir la terminal:

```bash
npm install -g @ionic/cli
```

### Error al instalar dependencias

Elimina `node_modules` y el archivo de bloqueo, y vuelve a instalar:

```bash
rm -rf node_modules package-lock.json
npm install
```

En Windows, elimina `node_modules` desde el explorador o con:

```powershell
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

### La aplicación no se actualiza

Detén el servidor, borra la caché de Angular y vuelve a iniciarlo:

```bash
rm -rf .angular/cache
ionic serve
```

### Puerto 8100 ocupado

Puedes iniciar el servidor en otro puerto:

```bash
ionic serve --port 8200
```

## Contribuir

Las contribuciones son bienvenidas. Para proponer una mejora:

1. Haz un fork del repositorio.
2. Crea una rama descriptiva:

```bash
git checkout -b feature/nueva-mejora
```

3. Realiza los cambios y añade pruebas si corresponde.
4. Confirma los cambios con un mensaje claro:

```bash
git commit -m "feat: añade ejemplo de componente"
```

5. Sube la rama:

```bash
git push origin feature/nueva-mejora
```

6. Abre una pull request describiendo el cambio y su motivación.

Para reportar errores o sugerir ideas, utiliza la sección de issues del repositorio.

## Licencia

Este proyecto se distribuye con fines educativos y de ejemplo. Consulta el archivo `LICENSE` del repositorio para conocer los términos exactos de uso y distribución. Si no existe dicho archivo, ponte en contacto con el autor antes de reutilizar el código en un proyecto comercial.

## Autor

**jsersan**

- GitHub: [@jsersan](https://github.com/jsersan)
- Repositorio: [ionic-componentes](https://github.com/jsersan/ionic-componentes)

---

Hecho con Ionic y Angular.
