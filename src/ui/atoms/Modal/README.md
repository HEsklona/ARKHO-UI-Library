# Modal Component

## Descripción

El componente `Modal` es un overlay que se muestra sobre el contenido principal para mostrar información importante, formularios o confirmaciones. Incluye header, body y footer con acciones personalizables, múltiples tamaños y soporte completo para accesibilidad.

## Características

- ✅ Múltiples tamaños (sm, md, lg, xl)
- ✅ Header con título y botón de cierre
- ✅ Footer con acciones personalizables
- ✅ Overlay con fondo semitransparente
- ✅ Diseño responsive
- ✅ Soporte para modo oscuro
- ✅ Accesibilidad completa
- ✅ Botones integrados del sistema Button

## Propiedades

| Propiedad | Tipo | Requerido | Valor por defecto | Descripción |
|-----------|------|-----------|-------------------|-------------|
| `isOpen` | `boolean` | ✅ | - | Controla si el modal está visible |
| `onClose` | `() => void` | ✅ | - | Función que se ejecuta al cerrar |
| `title` | `string` | ❌ | - | Título del modal |
| `children` | `React.ReactNode` | ✅ | - | Contenido del modal |
| `footerActions` | `ModalAction[]` | ❌ | - | Acciones del footer |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | ❌ | `'md'` | Tamaño del modal |
| `className` | `string` | ❌ | - | Clases CSS adicionales |

### ModalAction

| Propiedad | Tipo | Requerido | Descripción |
|-----------|------|-----------|-------------|
| `label` | `string` | ✅ | Texto del botón |
| `onClick` | `() => void` | ✅ | Función que se ejecuta al hacer clic |
| `variant` | `'primary' \| 'secondary' \| 'danger' \| 'outline'` | ❌ | Estilo del botón |

## Uso Básico

```tsx
import { Modal } from '@/ui/atoms/Modal';

function MyComponent() {
  const [isOpen, setIsOpen] = useState(false);

  const handleClose = () => setIsOpen(false);

  const footerActions = [
    {
      label: 'Cancelar',
      onClick: handleClose,
      variant: 'outline' as const
    },
    {
      label: 'Guardar',
      onClick: () => {
        console.log('Guardando...');
        handleClose();
      },
      variant: 'primary' as const
    }
  ];

  return (
    <>
      <button onClick={() => setIsOpen(true)}>
        Abrir Modal
      </button>

      <Modal
        isOpen={isOpen}
        onClose={handleClose}
        title="Mi Modal"
        footerActions={footerActions}
      >
        <p>Contenido del modal aquí.</p>
      </Modal>
    </>
  );
}
```

## Ejemplos

### Ejemplo 1: Modal de Confirmación

```tsx
import { useState } from 'react';
import { Modal } from '@/ui/atoms/Modal';

function DeleteConfirmation({ item, onConfirm, onCancel }) {
  const footerActions = [
    {
      label: 'Cancelar',
      onClick: onCancel,
      variant: 'outline' as const
    },
    {
      label: 'Eliminar',
      onClick: onConfirm,
      variant: 'danger' as const
    }
  ];

  return (
    <Modal
      isOpen={true}
      onClose={onCancel}
      title="Confirmar Eliminación"
      size="sm"
      footerActions={footerActions}
    >
      <div className="text-center">
        <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
          <svg className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.268 18.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
        </div>
        <p className="text-sm text-gray-500">
          ¿Estás seguro de que deseas eliminar <strong>{item.name}</strong>? 
          Esta acción no se puede deshacer.
        </p>
      </div>
    </Modal>
  );
}
```

### Ejemplo 2: Modal de Formulario

```tsx
import { useState } from 'react';
import { Modal } from '@/ui/atoms/Modal';

function UserFormModal({ isOpen, onClose, user, onSave }) {
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    role: user?.role || 'user'
  });

  const handleSave = () => {
    onSave(formData);
    onClose();
  };

  const footerActions = [
    {
      label: 'Cancelar',
      onClick: onClose,
      variant: 'outline' as const
    },
    {
      label: user ? 'Actualizar' : 'Crear',
      onClick: handleSave,
      variant: 'primary' as const
    }
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={user ? 'Editar Usuario' : 'Nuevo Usuario'}
      size="md"
      footerActions={footerActions}
    >
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nombre
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Rol
          </label>
          <select
            value={formData.role}
            onChange={(e) => setFormData({...formData, role: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="user">Usuario</option>
            <option value="admin">Administrador</option>
            <option value="moderator">Moderador</option>
          </select>
        </div>
      </div>
    </Modal>
  );
}
```

### Ejemplo 3: Modal de Información

```tsx
import { Modal } from '@/ui/atoms/Modal';

function InfoModal({ isOpen, onClose, title, content }) {
  const footerActions = [
    {
      label: 'Cerrar',
      onClick: onClose,
      variant: 'primary' as const
    }
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="lg"
      footerActions={footerActions}
    >
      <div className="prose max-w-none">
        {content}
      </div>
    </Modal>
  );
}
```

## Tamaños Disponibles

| Tamaño | Ancho Máximo | Uso Recomendado |
|--------|--------------|-----------------|
| `sm` | 448px | Confirmaciones, alertas |
| `md` | 512px | Formularios simples |
| `lg` | 672px | Formularios complejos |
| `xl` | 896px | Contenido extenso, tablas |

## Accesibilidad

- ✅ Focus management automático
- ✅ Escape key para cerrar
- ✅ Click en overlay para cerrar
- ✅ ARIA labels apropiados
- ✅ Navegación por teclado
- ✅ Screen reader friendly

## Consideraciones de UX

- Usa títulos descriptivos y claros
- Mantén el contenido conciso y enfocado
- Los botones de acción deben ser claros
- Considera el tamaño apropiado para el contenido
- Proporciona una forma clara de cerrar el modal

## Dependencias

- React 18+
- Tailwind CSS
- Button component (para acciones del footer)
