# Guía de Despliegue a NPM

## Pasos para desplegar tu librería

### 1. Preparar el paquete

```bash
# Instalar dependencias
npm install

# Construir la librería
npm run build
```

### 2. Configurar tu cuenta de NPM

```bash
# Iniciar sesión en NPM (si no lo has hecho)
npm login

# Verificar que estás logueado
npm whoami
```

### 3. Actualizar el package.json

Antes de publicar, asegúrate de actualizar estos campos en `package.json`:

- `name`: Cambia `@tu-usuario/arkho-button` por tu nombre de usuario real
- `author`: Cambia `Tu Nombre` por tu nombre real
- `repository.url`: Cambia la URL por tu repositorio real
- `homepage`: Cambia la URL por tu repositorio real

### 4. Verificar el paquete

```bash
# Ver qué archivos se incluirán en el paquete
npm pack --dry-run

# Probar el paquete localmente
npm pack
```

### 5. Publicar

```bash
# Publicar la librería
npm publish

# Si es un paquete con scope (@usuario/paquete), usa:
npm publish --access public
```

### 6. Verificar la publicación

Visita https://www.npmjs.com/package/@tu-usuario/arkho-button para ver tu paquete publicado.

## Comandos útiles

```bash
# Ver versión actual
npm version

# Incrementar versión patch (1.0.0 -> 1.0.1)
npm version patch

# Incrementar versión minor (1.0.0 -> 1.1.0)
npm version minor

# Incrementar versión major (1.0.0 -> 2.0.0)
npm version major

# Publicar nueva versión
npm publish
```

## Estructura del paquete publicado

Tu paquete incluirá:
- `dist/index.js` - Versión CommonJS
- `dist/index.esm.js` - Versión ES Modules
- `dist/index.d.ts` - Definiciones de TypeScript
- `dist/index.d.ts.map` - Source maps para TypeScript

## Notas importantes

1. **Estilos**: Los estilos de Tailwind se incluyen en el paquete, pero el usuario final debe tener Tailwind CSS instalado y configurado en su proyecto.

2. **Peer Dependencies**: React, React-DOM y Tailwind CSS son peer dependencies, por lo que el usuario debe tenerlos instalados.

3. **Configuración de Tailwind**: El usuario debe incluir la librería en su `tailwind.config.js` para que las clases se generen correctamente.

4. **Versiones**: Usa versionado semántico (semver) para las actualizaciones.

5. **Testing**: Antes de publicar, prueba tu librería en un proyecto real para asegurarte de que funciona correctamente.
