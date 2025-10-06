# Sidebar Component

## Descripción

El componente `Sidebar` es una barra lateral de navegación que se puede colapsar y expandir. Incluye soporte para elementos con submenús, navegación móvil, y un diseño responsive que se adapta a diferentes tamaños de pantalla. Es ideal para aplicaciones web con navegación compleja.

## Características

- ✅ Navegación colapsible/expandible
- ✅ Soporte para submenús
- ✅ Navegación móvil con overlay
- ✅ Botón de toggle integrado
- ✅ Diseño responsive
- ✅ Transiciones suaves
- ✅ Soporte para íconos
- ✅ Accesibilidad completa

## Propiedades

| Propiedad | Tipo | Requerido | Valor por defecto | Descripción |
|-----------|------|-----------|-------------------|-------------|
| `items` | `SidebarItem[]` | ✅ | - | Array de elementos de navegación |
| `platformName` | `string` | ❌ | `"Mi Plataforma"` | Nombre de la plataforma |
| `isOpen` | `boolean` | ✅ | - | Estado del sidebar (abierto/cerrado) |
| `onToggle` | `() => void` | ✅ | - | Función que se ejecuta al toggle |

### SidebarItem

| Propiedad | Tipo | Requerido | Descripción |
|-----------|------|-----------|-------------|
| `label` | `string` | ✅ | Texto del elemento |
| `to` | `string` | ❌ | URL de navegación |
| `icon` | `React.ReactNode` | ❌ | Ícono del elemento |
| `children` | `SidebarItem[]` | ❌ | Subelementos (submenú) |

## Uso Básico

```tsx
import { Sidebar } from '@/ui/atoms/Sidebar';
import { Home, Users, Settings } from 'lucide-react';

function MyComponent() {
  const [isOpen, setIsOpen] = useState(true);

  const sidebarItems = [
    {
      label: 'Inicio',
      to: '/',
      icon: <Home size={20} />
    },
    {
      label: 'Usuarios',
      to: '/users',
      icon: <Users size={20} />
    },
    {
      label: 'Configuración',
      to: '/settings',
      icon: <Settings size={20} />
    }
  ];

  return (
    <div className="flex">
      <Sidebar
        items={sidebarItems}
        isOpen={isOpen}
        onToggle={() => setIsOpen(!isOpen)}
        platformName="Mi App"
      />
      <main className="flex-1 p-6">
        {/* Contenido principal */}
      </main>
    </div>
  );
}
```

## Ejemplos

### Ejemplo 1: Sidebar Completo con Submenús

```tsx
import { useState } from 'react';
import { Sidebar } from '@/ui/atoms/Sidebar';
import { 
  Home, 
  Users, 
  Settings, 
  FileText, 
  BarChart3, 
  Mail,
  Calendar,
  HelpCircle
} from 'lucide-react';

function AppLayout() {
  const [isOpen, setIsOpen] = useState(true);

  const sidebarItems = [
    {
      label: 'Dashboard',
      to: '/dashboard',
      icon: <Home size={20} />
    },
    {
      label: 'Usuarios',
      icon: <Users size={20} />,
      children: [
        { label: 'Lista de Usuarios', to: '/users' },
        { label: 'Roles y Permisos', to: '/users/roles' },
        { label: 'Grupos', to: '/users/groups' }
      ]
    },
    {
      label: 'Reportes',
      icon: <BarChart3 size={20} />,
      children: [
        { label: 'Ventas', to: '/reports/sales' },
        { label: 'Usuarios', to: '/reports/users' },
        { label: 'Sistema', to: '/reports/system' }
      ]
    },
    {
      label: 'Documentos',
      to: '/documents',
      icon: <FileText size={20} />
    },
    {
      label: 'Calendario',
      to: '/calendar',
      icon: <Calendar size={20} />
    },
    {
      label: 'Mensajes',
      to: '/messages',
      icon: <Mail size={20} />
    },
    {
      label: 'Configuración',
      to: '/settings',
      icon: <Settings size={20} />
    },
    {
      label: 'Ayuda',
      to: '/help',
      icon: <HelpCircle size={20} />
    }
  ];

  return (
    <div className="flex h-screen">
      <Sidebar
        items={sidebarItems}
        isOpen={isOpen}
        onToggle={() => setIsOpen(!isOpen)}
        platformName="Admin Panel"
      />
      
      <main className="flex-1 overflow-auto">
        <div className="p-6">
          <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
          {/* Contenido principal */}
        </div>
      </main>
    </div>
  );
}
```

### Ejemplo 2: Sidebar Mínimo

```tsx
import { useState } from 'react';
import { Sidebar } from '@/ui/atoms/Sidebar';
import { Home, User, Settings } from 'lucide-react';

function SimpleLayout() {
  const [isOpen, setIsOpen] = useState(false);

  const sidebarItems = [
    {
      label: 'Inicio',
      to: '/',
      icon: <Home size={20} />
    },
    {
      label: 'Perfil',
      to: '/profile',
      icon: <User size={20} />
    },
    {
      label: 'Configuración',
      to: '/settings',
      icon: <Settings size={20} />
    }
  ];

  return (
    <div className="flex min-h-screen">
      <Sidebar
        items={sidebarItems}
        isOpen={isOpen}
        onToggle={() => setIsOpen(!isOpen)}
        platformName="Mi App"
      />
      
      <div className="flex-1 p-6">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="mb-4 p-2 bg-blue-600 text-white rounded-lg"
        >
          Toggle Sidebar
        </button>
        {/* Contenido */}
      </div>
    </div>
  );
}
```

### Ejemplo 3: Sidebar con Estado Persistente

```tsx
import { useState, useEffect } from 'react';
import { Sidebar } from '@/ui/atoms/Sidebar';
import { Home, Users, Settings } from 'lucide-react';

function PersistentSidebar() {
  const [isOpen, setIsOpen] = useState(() => {
    // Recuperar estado del localStorage
    const saved = localStorage.getItem('sidebar-open');
    return saved ? JSON.parse(saved) : true;
  });

  useEffect(() => {
    // Guardar estado en localStorage
    localStorage.setItem('sidebar-open', JSON.stringify(isOpen));
  }, [isOpen]);

  const sidebarItems = [
    {
      label: 'Inicio',
      to: '/',
      icon: <Home size={20} />
    },
    {
      label: 'Usuarios',
      to: '/users',
      icon: <Users size={20} />
    },
    {
      label: 'Configuración',
      to: '/settings',
      icon: <Settings size={20} />
    }
  ];

  return (
    <div className="flex h-screen">
      <Sidebar
        items={sidebarItems}
        isOpen={isOpen}
        onToggle={() => setIsOpen(!isOpen)}
        platformName="Mi App"
      />
      
      <main className="flex-1 p-6">
        <h1 className="text-2xl font-bold">Contenido Principal</h1>
      </main>
    </div>
  );
}
```

## Comportamiento Responsive

### Desktop
- Sidebar fijo a la izquierda
- Se puede colapsar/expandir con el botón de toggle
- Ancho: 256px (expandido) / 64px (colapsado)

### Mobile
- Sidebar oculto por defecto
- Botón hamburguesa en la esquina superior izquierda
- Overlay semitransparente cuando está abierto
- Se cierra al hacer clic en el overlay o navegar

## Estructura Visual

### Header
- Nombre de la plataforma (solo cuando está expandido)
- Botón de toggle (chevron izquierda/derecha)

### Navegación
- Elementos principales con íconos
- Submenús con indentación y borde izquierdo
- Estados hover y active

### Estados
- **Expandido**: Muestra texto e íconos
- **Colapsado**: Solo íconos
- **Mobile**: Overlay completo

## Accesibilidad

- ✅ Navegación por teclado
- ✅ Estados focus claramente indicados
- ✅ ARIA labels apropiados
- ✅ Screen reader friendly
- ✅ Contraste adecuado

## Consideraciones de UX

- Usa íconos reconocibles y consistentes
- Mantén la navegación simple y lógica
- Los submenús deben ser claramente distinguibles
- Considera el estado persistente del usuario
- El botón de toggle debe ser fácil de encontrar

## Estilos y Personalización

El componente utiliza clases de Tailwind CSS:

- **Fondo**: `bg-blue-500`
- **Texto**: `text-white`
- **Transiciones**: `transition-all duration-300`
- **Hover**: `hover:bg-blue-800`
- **Mobile**: `md:hidden` para botón hamburguesa

## Dependencias

- React 18+
- Tailwind CSS
- Lucide React (para íconos)
