# Icons Component

## Descripción

El componente `Icons` es un wrapper que proporciona acceso a todos los íconos de la librería Lucide React. Permite renderizar cualquier ícono de manera consistente con propiedades personalizables como tamaño, color, grosor del trazo y clases CSS adicionales. Es ideal para interfaces que requieren íconos consistentes y accesibles.

## Características

- ✅ Acceso completo a la librería Lucide React
- ✅ Tamaño personalizable
- ✅ Color personalizable
- ✅ Grosor del trazo ajustable
- ✅ Clases CSS adicionales
- ✅ Validación de íconos existentes
- ✅ Advertencias para íconos no encontrados
- ✅ TypeScript completo con autocompletado

## Propiedades

| Propiedad | Tipo | Requerido | Valor por defecto | Descripción |
|-----------|------|-----------|-------------------|-------------|
| `name` | `keyof typeof import("lucide-react")` | ✅ | - | Nombre del ícono de Lucide React |
| `size` | `number` | ❌ | `24` | Tamaño del ícono en píxeles |
| `color` | `string` | ❌ | `"currentColor"` | Color del ícono |
| `strokeWidth` | `number` | ❌ | `2` | Grosor del trazo del ícono |
| `className` | `string` | ❌ | `""` | Clases CSS adicionales |

## Uso Básico

```tsx
import { Icon } from '@/ui/atoms/Icons';

function MyComponent() {
  return (
    <div className="flex items-center space-x-4">
      <Icon name="Home" />
      <Icon name="User" size={32} color="blue" />
      <Icon name="Settings" strokeWidth={1.5} />
      <Icon name="Heart" className="text-red-500 hover:text-red-700" />
    </div>
  );
}
```

## Ejemplos

### Ejemplo 1: Navegación con Íconos

```tsx
import { Icon } from '@/ui/atoms/Icons';

function Navigation() {
  const navItems = [
    { name: 'Home', icon: 'Home', href: '/' },
    { name: 'About', icon: 'Info', href: '/about' },
    { name: 'Services', icon: 'Briefcase', href: '/services' },
    { name: 'Contact', icon: 'Mail', href: '/contact' },
  ];

  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex space-x-8">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="flex items-center space-x-2 px-3 py-4 text-gray-600 hover:text-blue-600 transition-colors"
            >
              <Icon name={item.icon} size={20} />
              <span className="font-medium">{item.name}</span>
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
```

### Ejemplo 2: Botones con Íconos

```tsx
import { Icon } from '@/ui/atoms/Icons';

function ActionButtons() {
  return (
    <div className="flex items-center space-x-3">
      <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
        <Icon name="Plus" size={16} />
        <span>Agregar</span>
      </button>
      
      <button className="flex items-center space-x-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors">
        <Icon name="Edit" size={16} />
        <span>Editar</span>
      </button>
      
      <button className="flex items-center space-x-2 bg-red-100 text-red-700 px-4 py-2 rounded-lg hover:bg-red-200 transition-colors">
        <Icon name="Trash2" size={16} />
        <span>Eliminar</span>
      </button>
    </div>
  );
}
```

### Ejemplo 3: Tarjetas de Estadísticas

```tsx
import { Icon } from '@/ui/atoms/Icons';

function StatsCards() {
  const stats = [
    {
      title: 'Usuarios Activos',
      value: '1,234',
      change: '+12%',
      icon: 'Users',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Ventas',
      value: '$45,678',
      change: '+8%',
      icon: 'TrendingUp',
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Conversiones',
      value: '89.2%',
      change: '-2%',
      icon: 'Target',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      title: 'Soporte',
      value: '24/7',
      change: '0%',
      icon: 'Headphones',
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div key={index} className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div className={`p-3 rounded-lg ${stat.bgColor}`}>
              <Icon name={stat.icon} size={24} className={stat.color} />
            </div>
            <span className={`text-sm font-medium ${stat.change.startsWith('+') ? 'text-green-600' : stat.change.startsWith('-') ? 'text-red-600' : 'text-gray-600'}`}>
              {stat.change}
            </span>
          </div>
          
          <div className="mt-4">
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-sm text-gray-600">{stat.title}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
```

### Ejemplo 4: Lista de Características

```tsx
import { Icon } from '@/ui/atoms/Icons';

function FeatureList() {
  const features = [
    {
      title: 'Seguridad Avanzada',
      description: 'Protección de datos con encriptación de extremo a extremo',
      icon: 'Shield',
      color: 'text-green-600'
    },
    {
      title: 'Sincronización en Tiempo Real',
      description: 'Tus datos se sincronizan automáticamente en todos los dispositivos',
      icon: 'RefreshCw',
      color: 'text-blue-600'
    },
    {
      title: 'Soporte 24/7',
      description: 'Nuestro equipo está disponible para ayudarte en cualquier momento',
      icon: 'Clock',
      color: 'text-purple-600'
    },
    {
      title: 'Fácil de Usar',
      description: 'Interfaz intuitiva diseñada para una experiencia fluida',
      icon: 'Zap',
      color: 'text-yellow-600'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {features.map((feature, index) => (
        <div key={index} className="flex items-start space-x-4">
          <div className="flex-shrink-0">
            <Icon name={feature.icon} size={32} className={feature.color} />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {feature.title}
            </h3>
            <p className="text-gray-600">
              {feature.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
```

### Ejemplo 5: Estados de Carga y Feedback

```tsx
import { useState } from 'react';
import { Icon } from '@/ui/atoms/Icons';

function LoadingStates() {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);

  const handleAction = async () => {
    setIsLoading(true);
    setIsSuccess(false);
    setIsError(false);

    try {
      // Simular operación
      await new Promise(resolve => setTimeout(resolve, 2000));
      setIsSuccess(true);
    } catch (error) {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <button
        onClick={handleAction}
        disabled={isLoading}
        className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
      >
        {isLoading && <Icon name="Loader2" size={16} className="animate-spin" />}
        {isSuccess && <Icon name="Check" size={16} />}
        {isError && <Icon name="X" size={16} />}
        {!isLoading && !isSuccess && !isError && <Icon name="Play" size={16} />}
        
        <span>
          {isLoading && 'Procesando...'}
          {isSuccess && '¡Completado!'}
          {isError && 'Error'}
          {!isLoading && !isSuccess && !isError && 'Ejecutar'}
        </span>
      </button>

      {isSuccess && (
        <div className="flex items-center space-x-2 text-green-600">
          <Icon name="CheckCircle" size={20} />
          <span>Operación completada exitosamente</span>
        </div>
      )}

      {isError && (
        <div className="flex items-center space-x-2 text-red-600">
          <Icon name="AlertCircle" size={20} />
          <span>Ocurrió un error durante la operación</span>
        </div>
      )}
    </div>
  );
}
```

## Íconos Populares

Algunos íconos comunes que puedes usar:

### Navegación
- `Home`, `Menu`, `Search`, `Settings`, `User`, `Bell`

### Acciones
- `Plus`, `Edit`, `Trash2`, `Save`, `Download`, `Upload`, `Copy`

### Estados
- `Check`, `X`, `AlertCircle`, `Info`, `Loader2`, `RefreshCw`

### Comunicación
- `Mail`, `Phone`, `MessageCircle`, `Send`, `Share`

### Archivos y Documentos
- `File`, `Folder`, `Image`, `Video`, `Music`, `Archive`

### Tiempo y Fechas
- `Calendar`, `Clock`, `Timer`, `CalendarDays`

## Tamaños Recomendados

| Contexto | Tamaño | Uso |
|----------|--------|-----|
| Botones pequeños | 16px | Botones compactos, iconos inline |
| Navegación | 20px | Menús, enlaces de navegación |
| Uso general | 24px | Uso estándar, iconos principales |
| Destacados | 32px | Características, estadísticas |
| Hero sections | 48px+ | Secciones principales, CTAs |

## Colores y Estilos

### Colores por Contexto
- **Primario**: `text-blue-600` - Acciones principales
- **Éxito**: `text-green-600` - Estados exitosos
- **Advertencia**: `text-yellow-600` - Advertencias
- **Error**: `text-red-600` - Errores, eliminación
- **Neutro**: `text-gray-600` - Información general

### Efectos Hover
```tsx
<Icon 
  name="Heart" 
  className="text-gray-400 hover:text-red-500 transition-colors cursor-pointer" 
/>
```

## Accesibilidad

- ✅ Los íconos heredan el color del texto por defecto
- ✅ Se pueden combinar con texto para mejor accesibilidad
- ✅ Soporte para lectores de pantalla cuando se usan con `aria-label`
- ✅ Tamaños apropiados para interacción táctil

## Consideraciones de UX

- Usa íconos consistentes para las mismas acciones
- Combina íconos con texto cuando sea necesario para claridad
- Los íconos deben ser reconocibles y universales
- Considera el contexto cultural al elegir íconos
- Mantén un tamaño mínimo de 16px para legibilidad

## Dependencias

- React 18+
- Lucide React
- TypeScript (para autocompletado)

## Notas Técnicas

- El componente valida que el ícono existe antes de renderizarlo
- Si un ícono no existe, se muestra una advertencia en consola
- Todos los íconos de Lucide React están disponibles
- El autocompletado de TypeScript ayuda a encontrar íconos disponibles
