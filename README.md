# 📚 DevFundamentos — Repositorio del Proyecto

Aplicación web y móvil que explica los conceptos fundamentales de programación y desarrollo de software.

---

## 📋 Contenido explicado

| # | Tema | Conceptos |
|---|------|-----------|
| 1 | **Repositorio de Software** | Control de versiones, Git, ramas, commits |
| 2 | **Programación Básica** | Definición, variables, control de flujo, funciones, estructuras de datos |
| 3 | **Pensamiento Computacional** | Descomposición, algorítmico, patrones, abstracción |
| 4 | **Desarrollo de Aplicaciones** | Entorno de despliegue, requerimientos, arquitectura |

---

## 🌐 Aplicación Web (GitHub Pages)

### Estructura
```
/
├── index.html      ← App web completa (HTML + CSS + JS puro)
└── README.md
```

### Publicar en GitHub Pages

1. **Crear repositorio en GitHub**
   ```bash
   git init
   git add .
   git commit -m "feat: app web fundamentos"
   git remote add origin https://github.com/TU_USUARIO/devfundamentos.git
   git push -u origin main
   ```

2. **Activar GitHub Pages**
   - Ve a tu repo en GitHub → **Settings** → **Pages**
   - En "Source" selecciona: **Deploy from a branch**
   - Branch: `main` / Folder: `/ (root)`
   - Clic en **Save**
   - Tu sitio estará en: `https://TU_USUARIO.github.io/devfundamentos`

3. **¡Listo!** En 1-2 minutos estará publicado.

---

## 📱 Aplicación Móvil (React Native + Expo)

### Estructura
```
/mobile-app
├── App.js           ← Toda la app (pantallas + navegación)
├── package.json     ← Dependencias
├── app.json         ← Config Expo
└── eas.json         ← Config build APK
```

### Instalación y ejecución local

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar en modo desarrollo
npx expo start

# Luego escanea el QR con la app Expo Go en tu celular
```

### Generar APK (Android)

#### Opción A — EAS Build (recomendado, en la nube)

```bash
# 1. Instalar EAS CLI
npm install -g eas-cli

# 2. Login en Expo
eas login

# 3. Configurar el proyecto
eas build:configure

# 4. Generar APK (gratis, tarda ~10 min)
eas build -p android --profile preview

# El APK se descarga desde expo.dev/accounts/TU_USUARIO/projects/DevFundamentos/builds
```

#### Opción B — Build local (requiere Android SDK)

```bash
# Instalar dependencias nativas
npx expo prebuild

# Generar APK debug
cd android && ./gradlew assembleDebug

# El APK queda en:
# android/app/build/outputs/apk/debug/app-debug.apk
```

### Archivo eas.json (necesario para EAS Build)

```json
{
  "cli": { "version": ">= 5.9.1" },
  "build": {
    "preview": {
      "android": { "buildType": "apk" }
    },
    "production": {
      "android": { "buildType": "app-bundle" }
    }
  }
}
```

### Archivo app.json (config básica)

```json
{
  "expo": {
    "name": "DevFundamentos",
    "slug": "devfundamentos",
    "version": "1.0.0",
    "orientation": "portrait",
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/icon.png",
        "backgroundColor": "#0a0a0f"
      },
      "package": "com.devfundamentos.app"
    }
  }
}
```

---

## 🗂️ Repositorio recomendado

```
devfundamentos/
│
├── web/                  ← Aplicación web
│   └── index.html
│
├── mobile/               ← Aplicación móvil
│   ├── App.js
│   ├── package.json
│   ├── app.json
│   └── eas.json
│
└── README.md
```

---

## 🛠️ Tecnologías usadas

| Parte | Tecnología |
|-------|-----------|
| Web | HTML5, CSS3, JavaScript (vanilla) |
| Móvil | React Native, Expo |
| Navegación | React Navigation (Drawer) |
| Build APK | EAS Build / Expo |
| Hosting web | GitHub Pages |

---

## 👩‍💻 Cómo contribuir

```bash
git checkout -b feature/mi-mejora
git commit -m "feat: descripción del cambio"
git push origin feature/mi-mejora
# Abre un Pull Request en GitHub
```

---

*Proyecto de clase — Fundamentos de Programación y Desarrollo de Software*
