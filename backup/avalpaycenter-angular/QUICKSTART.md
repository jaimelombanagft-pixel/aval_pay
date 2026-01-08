# 🚀 GUÍA DE INICIO RÁPIDO - AvalPayCenter Angular

## ⚡ Ejecutar el Proyecto en 3 Pasos

### Paso 1: Navegar al Directorio
```powershell
cd c:\Users\jmle\Documents\Analisis\AvalPayCenter\avalpaycenter-angular
```

### Paso 2: Instalar Dependencias
```powershell
npm install
```
⏱️ Esto tomará 2-3 minutos dependiendo de tu conexión.

### Paso 3: Ejecutar en Desarrollo
```powershell
npm start
```
🌐 La aplicación estará disponible en: **http://localhost:4200**

---

## 🎯 Comandos Útiles

### Desarrollo
```powershell
# Iniciar servidor de desarrollo
npm start

# Build en modo watch (auto-recompila cambios)
npm run watch
```

### Testing
```powershell
# Ejecutar tests unitarios
npm test

# Tests con reporte de cobertura
npm test -- --code-coverage
```

### Build de Producción
```powershell
# Generar build optimizado
npm run build

# Los archivos estarán en: dist/avalpaycenter-angular/
```

---

## 📁 Estructura de Archivos Principales

```
src/app/
├── shared/components/
│   ├── atoms/              # Button, Input, Icon
│   ├── molecules/          # SearchBar, Cards
│   └── organisms/          # Header, Footer
├── features/home/          # Página principal
└── app.component.ts        # Componente raíz
```

---

## 🎨 Personalización

### Cambiar Colores
Edita: `src/styles.scss`
```scss
:root {
  --color-primary: #TU_COLOR;
  --color-secondary: #TU_COLOR;
}
```

### Agregar Logos e Imágenes
Copia tus archivos a:
- `src/assets/images/` - Para logos y fotos
- `src/assets/icons/` - Para iconos SVG

---

## 🐛 Solución de Problemas

### Error: "ng no se reconoce como comando"
```powershell
npm install -g @angular/cli
```

### Error: "node_modules no encontrado"
```powershell
npm install
```

### Puerto 4200 ya en uso
```powershell
npm start -- --port 4201
```

---

## 📚 Documentación Completa

- [README.md](README.md) - Documentación principal
- [INSTALLATION.md](INSTALLATION.md) - Guía de instalación detallada
- [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - Resumen del proyecto

---

## ✅ Checklist de Verificación

- [ ] Node.js instalado (versión 18+)
- [ ] npm funcionando correctamente
- [ ] Dependencias instaladas (`npm install`)
- [ ] Servidor ejecutándose (`npm start`)
- [ ] Navegador abierto en http://localhost:4200

---

## 🎉 ¡Listo para Desarrollar!

El proyecto está completamente funcional y listo para usar.

**Próximos pasos sugeridos:**
1. Explorar la estructura del proyecto
2. Revisar componentes en `src/app/shared/components`
3. Personalizar estilos en `src/styles.scss`
4. Agregar tus propias imágenes en `src/assets`

**¿Dudas?** Consulta el [README.md](README.md) completo.

---

*Desarrollado con Angular 17 + TypeScript + SCSS*
