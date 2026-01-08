# 🪟 Guía de Ejecución en Windows PowerShell

## 📋 Pre-requisitos

Antes de comenzar, asegúrate de tener instalado:

### ✅ Node.js y npm

Verifica si está instalado:
```powershell
node --version
npm --version
```

Si no está instalado, descarga desde: https://nodejs.org/ (versión LTS recomendada)

### ✅ Angular CLI (Opcional pero recomendado)

```powershell
npm install -g @angular/cli
```

Verifica la instalación:
```powershell
ng version
```

---

## 🚀 Pasos de Instalación

### 1️⃣ Abrir PowerShell como Administrador

- Presiona `Windows + X`
- Selecciona "Windows PowerShell (Admin)"

### 2️⃣ Navegar a la Carpeta del Proyecto

```powershell
cd C:\Users\jmle\Documents\Analisis\AvalPayCenter\avalpaycenter-angular
```

### 3️⃣ Instalar Dependencias

```powershell
npm install
```

⏱️ **Tiempo estimado**: 2-3 minutos

**Si aparece un error de política de ejecución:**
```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

### 4️⃣ Ejecutar el Servidor de Desarrollo

```powershell
npm start
```

O usando Angular CLI:
```powershell
ng serve
```

🌐 **La aplicación estará disponible en**: http://localhost:4200

---

## 🎯 Comandos Útiles en PowerShell

### Desarrollo
```powershell
# Iniciar servidor de desarrollo
npm start

# Iniciar con puerto específico
npm start -- --port 4201

# Abrir automáticamente el navegador
npm start -- --open
```

### Build
```powershell
# Build de producción
npm run build

# Build de desarrollo
ng build --configuration development
```

### Testing
```powershell
# Ejecutar tests
npm test

# Ejecutar tests una sola vez
npm test -- --watch=false

# Tests con cobertura
npm test -- --code-coverage
```

### Limpiar y Reinstalar
```powershell
# Eliminar node_modules
Remove-Item -Recurse -Force node_modules

# Eliminar package-lock.json
Remove-Item package-lock.json

# Reinstalar
npm install
```

---

## 🐛 Solución de Problemas Comunes

### ❌ Error: "ng no se reconoce como un comando"

**Solución:**
```powershell
npm install -g @angular/cli
```

### ❌ Error: "No se puede ejecutar scripts"

**Solución:**
```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

### ❌ Error: "Puerto 4200 ya está en uso"

**Solución 1** - Usar otro puerto:
```powershell
npm start -- --port 4201
```

**Solución 2** - Cerrar proceso existente:
```powershell
# Encontrar el proceso
Get-Process | Where-Object {$_.Path -like "*node*"}

# Terminar el proceso (reemplaza XXXX con el PID)
Stop-Process -Id XXXX -Force
```

### ❌ Error: "EACCES: permission denied"

**Solución:**
Ejecuta PowerShell como Administrador.

### ❌ Error: "Cannot find module..."

**Solución:**
```powershell
Remove-Item -Recurse -Force node_modules
npm install
```

---

## 📂 Abrir Proyecto en VS Code desde PowerShell

```powershell
# Navegar al proyecto
cd C:\Users\jmle\Documents\Analisis\AvalPayCenter\avalpaycenter-angular

# Abrir en VS Code
code .
```

---

## 🔍 Verificar Estado del Proyecto

### Verificar Estructura de Archivos
```powershell
# Listar archivos principales
Get-ChildItem -Path . -Recurse -Include *.ts, *.scss, *.html | Select-Object FullName
```

### Verificar Dependencias Instaladas
```powershell
npm list --depth=0
```

### Verificar Versión de Angular
```powershell
ng version
```

---

## 🌐 Acceder a la Aplicación

Una vez que el servidor esté ejecutándose:

1. Abre tu navegador
2. Navega a: **http://localhost:4200**
3. La página debería cargar automáticamente

**Hot Reload Habilitado**: Los cambios en el código se reflejarán automáticamente en el navegador.

---

## 🛑 Detener el Servidor

En la ventana de PowerShell donde está ejecutándose el servidor:

- Presiona `Ctrl + C`
- Confirma con `S` (Sí) o `Y` (Yes)

---

## 📊 Comandos de Información

```powershell
# Ver versión de Node
node -v

# Ver versión de npm
npm -v

# Ver versión de Angular CLI
ng version

# Ver información del proyecto
npm list --depth=0
```

---

## 🔄 Actualizar Dependencias (Opcional)

```powershell
# Verificar actualizaciones disponibles
npm outdated

# Actualizar dependencias menores
npm update

# Actualizar Angular CLI
npm install -g @angular/cli@latest
```

---

## 📝 Atajos de Teclado en PowerShell

| Atajo | Acción |
|-------|--------|
| `Ctrl + C` | Detener proceso |
| `Ctrl + L` | Limpiar pantalla |
| `↑` / `↓` | Navegar historial de comandos |
| `Tab` | Autocompletar |
| `Ctrl + R` | Buscar en historial |

---

## 📦 Crear Build para Producción

```powershell
# Generar build optimizado
npm run build

# Los archivos estarán en:
cd dist\avalpaycenter-angular

# Listar archivos generados
Get-ChildItem -Recurse
```

---

## 🎨 Modificar Variables de Entorno

### Para Desarrollo
Edita: `src\environments\environment.development.ts`

### Para Producción
Edita: `src\environments\environment.ts`

```powershell
# Abrir en VS Code
code src\environments\environment.development.ts
```

---

## 🔐 Permisos de Ejecución

Si encuentras problemas de permisos, ejecuta:

```powershell
# Ver política actual
Get-ExecutionPolicy

# Cambiar política (Opción 1 - Recomendada)
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned

# Cambiar política (Opción 2 - Menos restrictiva)
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy Unrestricted
```

---

## ✅ Checklist de Verificación

Antes de empezar, verifica:

- [ ] Node.js instalado (v18+)
- [ ] npm funcionando
- [ ] PowerShell con permisos adecuados
- [ ] Navegador web disponible
- [ ] Conexión a internet (para npm install)
- [ ] 2GB de espacio en disco

---

## 📞 Comandos de Diagnóstico

Si algo no funciona, ejecuta estos comandos para diagnóstico:

```powershell
# Información del sistema
$PSVersionTable

# Información de Node
node -v
npm -v

# Verificar PATH de npm
npm config get prefix

# Limpiar cache de npm
npm cache clean --force

# Verificar integridad del proyecto
npm audit
```

---

## 🎯 Próximos Pasos

Una vez que la aplicación esté ejecutándose:

1. ✅ Explorar la interfaz en el navegador
2. ✅ Abrir el código en VS Code
3. ✅ Revisar la estructura de componentes
4. ✅ Personalizar estilos y colores
5. ✅ Agregar tus propias imágenes

---

## 📚 Recursos Adicionales

- [Documentación de Angular](https://angular.io/docs)
- [Documentación de PowerShell](https://docs.microsoft.com/powershell)
- [Node.js Documentation](https://nodejs.org/docs)

---

## 💡 Tips para Windows

### Usar alias de PowerShell
```powershell
# Crear alias para ng serve
New-Alias -Name start -Value ng serve

# Ahora puedes usar:
start
```

### Crear Script de Inicio Rápido
Crea un archivo `start.ps1`:
```powershell
# Navegar al proyecto
cd C:\Users\jmle\Documents\Analisis\AvalPayCenter\avalpaycenter-angular

# Verificar dependencias
if (-not (Test-Path "node_modules")) {
    Write-Host "Instalando dependencias..." -ForegroundColor Yellow
    npm install
}

# Iniciar servidor
Write-Host "Iniciando servidor de desarrollo..." -ForegroundColor Green
npm start
```

Ejecutar:
```powershell
.\start.ps1
```

---

**¡Listo! Tu proyecto Angular está configurado y ejecutándose en Windows** 🎉

Para más información, consulta el [README.md](README.md) principal.
