# Label Component

## Descripción

El componente `Label` es un elemento de etiqueta que se utiliza para asociar texto descriptivo con elementos de formulario. Proporciona una estructura consistente para etiquetas con soporte para campos requeridos y personalización completa.

## Características

- ✅ Asociación correcta con elementos de formulario
- ✅ Indicador visual para campos requeridos
- ✅ Soporte para modo oscuro
- ✅ Personalización completa con className
- ✅ Accesibilidad completa

## Propiedades

| Propiedad | Tipo | Requerido | Valor por defecto | Descripción |
|-----------|------|-----------|-------------------|-------------|
| `htmlFor` | `string` | ✅ | - | ID del elemento asociado |
| `children` | `React.ReactNode` | ✅ | - | Contenido de la etiqueta |
| `required` | `boolean` | ❌ | `false` | Muestra asterisco rojo si es requerido |
| `className` | `string` | ❌ | - | Clases CSS adicionales |

## Uso Básico

```tsx
import { Label } from '@/ui/atoms/Label';

function MyComponent() {
  return (
    <div className="space-y-2">
      <Label htmlFor="name">Nombre completo</Label>
      <input id="name" type="text" className="w-full px-3 py-2 border rounded-lg" />
      
      <Label htmlFor="email" required>Email</Label>
      <input id="email" type="email" className="w-full px-3 py-2 border rounded-lg" />
    </div>
  );
}
```

## Ejemplos

### Ejemplo 1: Formulario de Contacto

```tsx
import { Label } from '@/ui/atoms/Label';

function ContactForm() {
  return (
    <form className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-sm space-y-4">
      <div>
        <Label htmlFor="name" required>Nombre</Label>
        <input
          id="name"
          type="text"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>
      
      <div>
        <Label htmlFor="email" required>Email</Label>
        <input
          id="email"
          type="email"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>
      
      <div>
        <Label htmlFor="message">Mensaje</Label>
        <textarea
          id="message"
          rows={4}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </form>
  );
}
```

### Ejemplo 2: Configuraciones de Usuario

```tsx
import { Label } from '@/ui/atoms/Label';

function UserSettings() {
  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <div>
        <Label htmlFor="username" required>Nombre de usuario</Label>
        <input
          id="username"
          type="text"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
        />
      </div>
      
      <div>
        <Label htmlFor="bio">Biografía</Label>
        <textarea
          id="bio"
          rows={3}
          placeholder="Cuéntanos sobre ti..."
          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
        />
      </div>
      
      <div>
        <Label htmlFor="notifications">Recibir notificaciones</Label>
        <input
          id="notifications"
          type="checkbox"
          className="mr-2"
        />
        <span className="text-sm text-gray-600">Recibir actualizaciones por email</span>
      </div>
    </div>
  );
}
```

## Estilos y Personalización

El componente utiliza clases de Tailwind CSS:

- **Texto base**: `block text-xs md:text-sm font-medium leading-6 text-gray-900 dark:text-white mb-1`
- **Asterisco requerido**: `text-red-400 ml-1`
- **Responsive**: Tamaño de texto se adapta a la pantalla

## Accesibilidad

- ✅ Uso correcto de `htmlFor` para asociar con elementos
- ✅ Soporte para lectores de pantalla
- ✅ Contraste adecuado en modo claro y oscuro
- ✅ Indicador visual claro para campos requeridos

## Consideraciones de UX

- Usa etiquetas descriptivas y claras
- El asterisco rojo indica claramente campos requeridos
- Mantén consistencia en el estilo de etiquetas
- Considera el contexto del formulario

## Dependencias

- React 18+
- Tailwind CSS
- clsx (para manejo de clases)
