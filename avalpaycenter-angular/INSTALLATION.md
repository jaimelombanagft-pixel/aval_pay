# AvalPayCenter Angular - Guía de Instalación y Ejecución

## 🚀 Inicio Rápido

### 1. Instalar Dependencias

```powershell
cd avalpaycenter-angular
npm install
```

### 2. Ejecutar en Desarrollo

```powershell
npm start
```

La aplicación estará disponible en: **http://localhost:4200**

### 3. Build de Producción

```powershell
npm run build
```

Los archivos optimizados estarán en `dist/avalpaycenter-angular/`

## 📋 Comandos Disponibles

```powershell
# Desarrollo
npm start              # Inicia servidor de desarrollo
npm run watch          # Build en modo watch

# Testing
npm test               # Ejecuta tests unitarios
npm run test:coverage  # Tests con coverage report

# Build
npm run build          # Build de producción
npm run build:dev      # Build de desarrollo

# Linting
npm run lint           # Ejecuta ESLint
```

## 🎨 Estructura de Componentes

### Atomic Design Pattern

```
atoms/          → Componentes básicos (Button, Input, Icon)
molecules/      → Componentes compuestos (SearchBar, Card)
organisms/      → Componentes complejos (Header, Footer)
templates/      → Layouts y páginas
```

## 🔧 Tecnologías

- Angular 17.3
- TypeScript 5.4
- SCSS
- RxJS 7.8

## 📝 Notas

- Path aliases configurados: `@core/*`, `@shared/*`, `@features/*`
- TypeScript strict mode habilitado
- Componentes standalone (sin módulos)
- Responsive design implementado
- Accesibilidad WCAG 2.1 AA

## 🆘 Solución de Problemas

Si tienes problemas con la instalación:

```powershell
# Limpiar cache y reinstalar
rm -rf node_modules package-lock.json
npm install

# Si hay problemas con Angular CLI
npm install -g @angular/cli@latest
```

## 📞 Contacto

Para más información, consulta el [README.md](README.md) principal.
