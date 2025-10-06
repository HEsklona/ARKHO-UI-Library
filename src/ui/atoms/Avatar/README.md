# Avatar Component

## Descripción

El componente `Avatar` es un elemento visual que representa a un usuario mediante sus iniciales. Es ideal para mostrar la identidad del usuario en interfaces, listas de usuarios, perfiles, o cualquier lugar donde se necesite una representación visual compacta de una persona.

## Características

- ✅ Múltiples tamaños (sm, md, lg, xl, 2xl)
- ✅ Variantes de estilo (primary, primary-gradient, primary-outline, secondary, secondary-gradient, secondary-outline)
- ✅ Diseño responsive
- ✅ Soporte para modo oscuro
- ✅ Transiciones suaves
- ✅ Personalización completa con className

## Propiedades

| Propiedad | Tipo | Requerido | Valor por defecto | Descripción |
|-----------|------|-----------|-------------------|-------------|
| `initials` | `string` | ✅ | - | Las iniciales que se mostrarán en el avatar |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl' \| '2xl'` | ❌ | `'md'` | Tamaño del avatar |
| `variant` | `'primary' \| 'primary-gradient' \| 'primary-outline' \| 'secondary' \| 'secondary-gradient' \| 'secondary-outline'` | ❌ | `'primary'` | Estilo visual del avatar |
| `className` | `string` | ❌ | - | Clases CSS adicionales para personalización |

## Uso Básico

```tsx
import { Avatar } from '@/ui/atoms/Avatar';

function MyComponent() {
  return (
    <div className="flex items-center space-x-4">
      <Avatar initials="JP" />
      <Avatar initials="AM" size="lg" variant="primary-gradient" />
      <Avatar initials="LS" size="sm" variant="secondary-outline" />
    </div>
  );
}
```

## Ejemplos

### Ejemplo 1: Lista de Usuarios

```tsx
import { Avatar } from '@/ui/atoms/Avatar';

const users = [
  { name: 'Juan Pérez', initials: 'JP' },
  { name: 'Ana Martínez', initials: 'AM' },
  { name: 'Luis Sánchez', initials: 'LS' },
];

function UserList() {
  return (
    <div className="space-y-3">
      {users.map((user, index) => (
        <div key={index} className="flex items-center space-x-3 p-3 bg-white rounded-lg shadow-sm">
          <Avatar 
            initials={user.initials} 
            size="md" 
            variant="primary-gradient" 
          />
          <span className="font-medium text-gray-900">{user.name}</span>
        </div>
      ))}
    </div>
  );
}
```

### Ejemplo 2: Diferentes Tamaños y Variantes

```tsx
import { Avatar } from '@/ui/atoms/Avatar';

function AvatarShowcase() {
  return (
    <div className="grid grid-cols-2 gap-6 p-6">
      {/* Tamaños */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Tamaños</h3>
        <div className="flex items-center space-x-4">
          <Avatar initials="XS" size="sm" />
          <Avatar initials="MD" size="md" />
          <Avatar initials="LG" size="lg" />
          <Avatar initials="XL" size="xl" />
          <Avatar initials="2X" size="2xl" />
        </div>
      </div>

      {/* Variantes */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Variantes</h3>
        <div className="flex items-center space-x-4">
          <Avatar initials="P" variant="primary" />
          <Avatar initials="PG" variant="primary-gradient" />
          <Avatar initials="PO" variant="primary-outline" />
          <Avatar initials="S" variant="secondary" />
          <Avatar initials="SG" variant="secondary-gradient" />
          <Avatar initials="SO" variant="secondary-outline" />
        </div>
      </div>
    </div>
  );
}
```

### Ejemplo 3: Avatar con Información Adicional

```tsx
import { Avatar } from '@/ui/atoms/Avatar';

function UserProfile({ user }) {
  return (
    <div className="flex items-center space-x-4 p-4 bg-white rounded-xl shadow-sm border">
      <Avatar 
        initials={user.initials} 
        size="xl" 
        variant="primary-gradient"
        className="ring-2 ring-blue-100"
      />
      <div>
        <h3 className="text-lg font-semibold text-gray-900">{user.name}</h3>
        <p className="text-sm text-gray-500">{user.role}</p>
        <span className="inline-block mt-1 px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">
          Activo
        </span>
      </div>
    </div>
  );
}
```

## Tamaños Disponibles

| Tamaño | Dimensiones | Uso Recomendado |
|--------|-------------|-----------------|
| `sm` | 24x24px | Listas compactas, comentarios |
| `md` | 32x32px | Uso general, navegación |
| `lg` | 40x40px | Tarjetas de usuario, perfiles |
| `xl` | 48x48px | Perfiles destacados |
| `2xl` | 64x64px | Perfiles principales, headers |

## Variantes de Estilo

| Variante | Descripción | Uso Recomendado |
|----------|-------------|-----------------|
| `primary` | Fondo azul sólido | Usuarios principales |
| `primary-gradient` | Gradiente azul | Usuarios destacados |
| `primary-outline` | Borde azul, fondo blanco | Usuarios secundarios |
| `secondary` | Fondo blanco/gris | Usuarios generales |
| `secondary-gradient` | Gradiente gris | Usuarios inactivos |
| `secondary-outline` | Borde gris, fondo blanco | Usuarios deshabilitados |

## Estilos y Personalización

El componente utiliza clases de Tailwind CSS y está diseñado para integrarse perfectamente con el sistema de diseño:

- Colores primarios: `bg-blue-700`, `hover:bg-blue-900`
- Gradientes: `bg-gradient-to-r from-blue-700 to-blue-900`
- Bordes: `border-2 border-blue-700`
- Transiciones: `transition-colors`
- Soporte completo para modo oscuro

## Accesibilidad

- ✅ Uso correcto de `aria-label` (recomendado para casos específicos)
- ✅ Contraste adecuado en todas las variantes
- ✅ Texto seleccionable con `select-none` para evitar selección accidental
- ✅ Soporte para lectores de pantalla

## Consideraciones de UX

- Las iniciales deben ser claras y legibles
- Usar máximo 2-3 caracteres para las iniciales
- Considerar el contraste con el fondo en diferentes variantes
- Los avatares grandes son más impactantes visualmente
- Los gradientes añaden profundidad visual

## Dependencias

- React 18+
- Tailwind CSS
- class-variance-authority (cva)
- Lucide React (para íconos adicionales si se requiere)
