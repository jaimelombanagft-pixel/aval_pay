# Assets Directory

This directory contains all static assets for the application.

## Structure

```
assets/
├── images/          # Images (logos, photos, etc.)
│   ├── logo-aval-paycenter.svg
│   ├── aval-group-logo.png
│   ├── pse-logo.png
│   ├── visa-mastercard-logo.png
│   ├── banco-bogota.svg
│   ├── banco-occidente.svg
│   ├── banco-popular.svg
│   ├── av-villas.svg
│   ├── grupo-aval.svg
│   ├── norton-security.svg
│   └── vigilado-superintendencia.webp
│
└── icons/           # SVG icons for categories
    ├── category-pagos-rapidos.svg
    ├── category-obligaciones.svg
    ├── category-servicios-publicos.svg
    ├── category-conjuntos.svg
    └── category-salud.svg
```

## Image Optimization

- Use SVG for logos and icons when possible
- Use WebP for photos with PNG/JPG fallback
- Optimize images before adding them to the project
- Use lazy loading for images below the fold

## Naming Convention

- Use kebab-case for file names
- Be descriptive but concise
- Include format in name if relevant (e.g., `-icon`, `-logo`, `-bg`)

## Usage

```typescript
// In component
<img src="/assets/images/logo-aval-paycenter.svg" alt="AvalPayCenter" />
```

```scss
// In SCSS
background-image: url('/assets/images/background.jpg');
```
