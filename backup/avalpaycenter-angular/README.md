# AvalPayCenter - Angular Implementation

## 📋 Descripción

Réplica pixel-perfect de la landing page de AvalPayCenter construida con Angular 17+, siguiendo las mejores prácticas de desarrollo frontend, arquitectura limpia y Atomic Design.

## ✨ Características

- ✅ **Angular 17+** con Standalone Components
- ✅ **TypeScript Strict Mode** para máxima type safety
- ✅ **Atomic Design** (Atoms, Molecules, Organisms)
- ✅ **Clean Architecture** con separación clara de responsabilidades
- ✅ **SCSS Modular** con variables CSS y theming
- ✅ **Fully Responsive** (Mobile-first design)
- ✅ **Accesibilidad WCAG 2.1 AA**
- ✅ **Performance Optimizada** (Lazy loading, optimización de assets)
- ✅ **SEO-Friendly** con HTML semántico
- ✅ **RxJS** para manejo de eventos reactivos

## 🏗️ Arquitectura del Proyecto

```
avalpaycenter-angular/
├── src/
│   ├── app/
│   │   ├── core/                    # Servicios core, guards, interceptors
│   │   ├── shared/                  # Componentes compartidos (Atomic Design)
│   │   │   ├── components/
│   │   │   │   ├── atoms/           # Componentes básicos
│   │   │   │   │   ├── button/
│   │   │   │   │   ├── input/
│   │   │   │   │   └── icon/
│   │   │   │   ├── molecules/       # Componentes compuestos
│   │   │   │   │   ├── search-bar/
│   │   │   │   │   ├── category-card/
│   │   │   │   │   └── payment-method-card/
│   │   │   │   └── organisms/       # Componentes complejos
│   │   │   │       ├── header/
│   │   │   │       └── footer/
│   │   ├── features/                # Feature modules
│   │   │   └── home/                # Home page
│   │   ├── app.component.ts
│   │   ├── app.config.ts
│   │   └── app.routes.ts
│   ├── assets/                      # Assets estáticos
│   │   ├── images/
│   │   └── icons/
│   ├── styles.scss                  # Estilos globales
│   ├── index.html
│   └── main.ts
├── angular.json
├── tsconfig.json
├── package.json
└── README.md
```

## 🎨 Atomic Design Implementado

### Atoms (Átomos)
Componentes básicos e indivisibles:
- **Button**: Botones con múltiples variantes (primary, secondary, outline, ghost, link)
- **Input**: Campos de entrada con validación y accesibilidad
- **Icon**: Sistema de iconos SVG reutilizable

### Molecules (Moléculas)
Componentes compuestos de átomos:
- **SearchBar**: Barra de búsqueda con input y botón
- **CategoryCard**: Tarjeta de categoría con icono y título
- **PaymentMethodCard**: Tarjeta de método de pago con logo y descripción

### Organisms (Organismos)
Componentes complejos que forman secciones:
- **Header**: Cabecera con navegación y menú móvil
- **Footer**: Pie de página con links y logos corporativos

## 🚀 Instalación y Ejecución

### Prerequisitos

- Node.js >= 18.x
- npm >= 9.x
- Angular CLI >= 17.x

### Instalación

```bash
# Clonar el repositorio
cd avalpaycenter-angular

# Instalar dependencias
npm install

# Instalar Angular CLI globalmente (si no lo tienes)
npm install -g @angular/cli
```

### Desarrollo

```bash
# Iniciar servidor de desarrollo
npm start
# o
ng serve

# La aplicación estará disponible en http://localhost:4200
```

### Build de Producción

```bash
# Crear build optimizado
npm run build
# o
ng build --configuration production

# Los archivos estarán en dist/avalpaycenter-angular/
```

### Testing

```bash
# Ejecutar tests unitarios
npm test
# o
ng test

# Ejecutar tests con coverage
ng test --code-coverage
```

### Linting

```bash
# Ejecutar linter
npm run lint
# o
ng lint
```

## 🎨 Sistema de Diseño

### Variables CSS

El proyecto utiliza CSS Custom Properties para un theming consistente:

```scss
// Colors
--color-primary: #0033A0;
--color-secondary: #00B4E6;
--color-accent: #FF6B00;

// Typography
--font-family-primary: 'Inter', sans-serif;
--font-size-base: 1rem;

// Spacing
--spacing-md: 1rem;
--spacing-lg: 1.5rem;

// Shadows
--shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.1);
```

### Breakpoints

```scss
Mobile: < 640px
Tablet: 640px - 1024px
Desktop: > 1024px
Wide: > 1280px
```

## ♿ Accesibilidad

El proyecto implementa las siguientes prácticas de accesibilidad:

- ✅ **HTML Semántico**: Uso correcto de etiquetas semánticas
- ✅ **ARIA Attributes**: Labels, roles y estados ARIA
- ✅ **Navegación por Teclado**: Todos los elementos interactivos son accesibles
- ✅ **Focus Visible**: Indicadores claros de foco
- ✅ **Contraste de Color**: Cumple WCAG AA
- ✅ **Screen Reader Friendly**: Optimizado para lectores de pantalla
- ✅ **Alt Text**: Todas las imágenes tienen texto alternativo descriptivo

## 📱 Responsive Design

- **Mobile-First**: Diseño optimizado primero para móviles
- **Breakpoints Estratégicos**: Adaptación fluida en todos los dispositivos
- **Touch-Friendly**: Áreas de toque de 44px mínimo
- **Viewport Meta**: Configuración correcta del viewport

## ⚡ Optimización de Performance

- **Lazy Loading**: Carga diferida de componentes y rutas
- **Bundle Size**: Optimización de bundles con tree-shaking
- **Image Optimization**: Formatos modernos (WebP, SVG)
- **CSS Scoping**: Estilos encapsulados por componente
- **Change Detection**: OnPush strategy donde aplica

## 🧪 Testing

```typescript
// Ejemplo de test unitario
describe('ButtonComponent', () => {
  it('should render with primary variant', () => {
    // Test implementation
  });
});
```

## 📦 Estructura de Componentes

### Button Component

```html
<app-button 
  variant="primary" 
  size="md" 
  [disabled]="false"
  (clicked)="handleClick()">
  Click me
</app-button>
```

**Props:**
- `variant`: 'primary' | 'secondary' | 'outline' | 'ghost' | 'link'
- `size`: 'sm' | 'md' | 'lg'
- `disabled`: boolean
- `fullWidth`: boolean
- `ariaLabel`: string

### Input Component

```html
<app-input
  label="Nombre"
  type="text"
  placeholder="Ingresa tu nombre"
  [required]="true"
  [error]="errorMessage">
</app-input>
```

### Search Bar Component

```html
<app-search-bar (search)="onSearch($event)"></app-search-bar>
```

## 🛠️ Tecnologías Utilizadas

- **Framework**: Angular 17.3.0
- **Language**: TypeScript 5.4.0
- **Styling**: SCSS
- **State Management**: RxJS 7.8.0
- **Build Tool**: Angular CLI
- **Testing**: Jasmine + Karma

## 📝 Buenas Prácticas Implementadas

### TypeScript

- ✅ Strict mode habilitado
- ✅ Tipos explícitos en todas las funciones
- ✅ Interfaces para todos los modelos
- ✅ Path aliases configurados

### Angular

- ✅ Standalone Components
- ✅ Signal-based reactivity
- ✅ Lazy loading de rutas
- ✅ OnPush change detection
- ✅ Reactive Forms

### SCSS

- ✅ Variables CSS globales
- ✅ Mixins reutilizables
- ✅ BEM naming convention
- ✅ Estilos encapsulados

### Git

- ✅ Commits semánticos
- ✅ Branches por feature
- ✅ Pull Requests con review

## 🔧 Configuración del IDE

### VS Code Extensions Recomendadas

```json
{
  "recommendations": [
    "angular.ng-template",
    "esbenp.prettier-vscode",
    "dbaeumer.vscode-eslint",
    "stylelint.vscode-stylelint",
    "bradlc.vscode-tailwindcss"
  ]
}
```

### Settings

```json
{
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  }
}
```

## 📄 Licencia

Este proyecto es una implementación de práctica con fines educativos.

## 👥 Autor

Desarrollado por un Senior Frontend Developer especializado en Angular.

## 🤝 Contribución

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📞 Soporte

Para preguntas o soporte, contactar a través de los issues del repositorio.

---

**Nota**: Este es un proyecto de demostración que replica el diseño de AvalPayCenter con fines educativos y de portfolio. No tiene afiliación oficial con Grupo AVAL.
