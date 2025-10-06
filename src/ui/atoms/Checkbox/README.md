# Checkbox Component

## Descripción

El componente `Checkbox` es un elemento de entrada que permite a los usuarios seleccionar una o más opciones de una lista. Incluye un diseño moderno con animaciones suaves, estados visuales claros y soporte completo para accesibilidad. Es ideal para formularios, listas de tareas, configuraciones y cualquier interfaz que requiera selección múltiple.

## Características

- ✅ Diseño moderno con animaciones suaves
- ✅ Estados visuales claros (checked, unchecked, disabled)
- ✅ Soporte para descripción opcional
- ✅ Accesibilidad completa (ARIA labels, navegación por teclado)
- ✅ Soporte para modo oscuro
- ✅ Efectos hover y focus
- ✅ Gradientes y sombras para mejor UX
- ✅ Transiciones suaves

## Propiedades

| Propiedad | Tipo | Requerido | Valor por defecto | Descripción |
|-----------|------|-----------|-------------------|-------------|
| `id` | `string` | ✅ | - | Identificador único del checkbox |
| `label` | `string` | ✅ | - | Texto principal del checkbox |
| `description` | `string` | ❌ | - | Texto descriptivo adicional |
| `checked` | `boolean` | ❌ | `false` | Estado del checkbox |
| `onChange` | `(checked: boolean) => void` | ❌ | - | Función que se ejecuta al cambiar el estado |
| `disabled` | `boolean` | ❌ | `false` | Deshabilita el checkbox |

## Uso Básico

```tsx
import { Checkbox } from '@/ui/atoms/Checkbox';

function MyComponent() {
  const [isChecked, setIsChecked] = useState(false);

  return (
    <Checkbox
      id="terms"
      label="Acepto los términos y condiciones"
      description="Al marcar esta casilla, confirmas que has leído y aceptado nuestros términos de servicio."
      checked={isChecked}
      onChange={setIsChecked}
    />
  );
}
```

## Ejemplos

### Ejemplo 1: Formulario de Registro

```tsx
import { useState } from 'react';
import { Checkbox } from '@/ui/atoms/Checkbox';

function RegistrationForm() {
  const [formData, setFormData] = useState({
    terms: false,
    newsletter: false,
    notifications: true
  });

  const handleCheckboxChange = (field) => (checked) => {
    setFormData(prev => ({ ...prev, [field]: checked }));
  };

  return (
    <form className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-sm">
      <h2 className="text-2xl font-bold mb-6">Crear Cuenta</h2>
      
      <div className="space-y-4">
        <Checkbox
          id="terms"
          label="Acepto los términos y condiciones"
          description="Debes aceptar nuestros términos para continuar"
          checked={formData.terms}
          onChange={handleCheckboxChange('terms')}
        />
        
        <Checkbox
          id="newsletter"
          label="Recibir newsletter"
          description="Recibe actualizaciones y ofertas especiales por email"
          checked={formData.newsletter}
          onChange={handleCheckboxChange('newsletter')}
        />
        
        <Checkbox
          id="notifications"
          label="Notificaciones push"
          description="Recibe notificaciones sobre actividad importante"
          checked={formData.notifications}
          onChange={handleCheckboxChange('notifications')}
        />
      </div>
      
      <button 
        type="submit"
        disabled={!formData.terms}
        className="w-full mt-6 bg-blue-600 text-white py-2 px-4 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Crear Cuenta
      </button>
    </form>
  );
}
```

### Ejemplo 2: Lista de Tareas

```tsx
import { useState } from 'react';
import { Checkbox } from '@/ui/atoms/Checkbox';

function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Completar el proyecto', completed: false, priority: 'high' },
    { id: 2, text: 'Revisar documentación', completed: true, priority: 'medium' },
    { id: 3, text: 'Enviar reporte semanal', completed: false, priority: 'low' },
  ]);

  const toggleTodo = (id) => {
    setTodos(prev => prev.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-600';
      case 'medium': return 'text-yellow-600';
      case 'low': return 'text-green-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-sm">
      <h2 className="text-xl font-bold mb-4">Lista de Tareas</h2>
      
      <div className="space-y-3">
        {todos.map(todo => (
          <div key={todo.id} className="flex items-center space-x-3">
            <Checkbox
              id={`todo-${todo.id}`}
              label={todo.text}
              description={`Prioridad: ${todo.priority}`}
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />
            <span className={`text-sm font-medium ${getPriorityColor(todo.priority)}`}>
              {todo.priority.toUpperCase()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
```

### Ejemplo 3: Configuraciones de Usuario

```tsx
import { useState } from 'react';
import { Checkbox } from '@/ui/atoms/Checkbox';

function UserSettings() {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    darkMode: false,
    twoFactorAuth: true,
    dataSharing: false
  });

  const handleSettingChange = (setting) => (checked) => {
    setSettings(prev => ({ ...prev, [setting]: checked }));
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-sm">
      <h2 className="text-2xl font-bold mb-6">Configuraciones</h2>
      
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold mb-4">Notificaciones</h3>
          <div className="space-y-4">
            <Checkbox
              id="email-notifications"
              label="Notificaciones por email"
              description="Recibe notificaciones importantes por correo electrónico"
              checked={settings.emailNotifications}
              onChange={handleSettingChange('emailNotifications')}
            />
            
            <Checkbox
              id="sms-notifications"
              label="Notificaciones por SMS"
              description="Recibe alertas críticas por mensaje de texto"
              checked={settings.smsNotifications}
              onChange={handleSettingChange('smsNotifications')}
            />
          </div>
        </div>
        
        <div>
          <h3 className="text-lg font-semibold mb-4">Apariencia</h3>
          <Checkbox
            id="dark-mode"
            label="Modo oscuro"
            description="Usa el tema oscuro para una mejor experiencia nocturna"
            checked={settings.darkMode}
            onChange={handleSettingChange('darkMode')}
          />
        </div>
        
        <div>
          <h3 className="text-lg font-semibold mb-4">Seguridad</h3>
          <div className="space-y-4">
            <Checkbox
              id="two-factor-auth"
              label="Autenticación de dos factores"
              description="Añade una capa extra de seguridad a tu cuenta"
              checked={settings.twoFactorAuth}
              onChange={handleSettingChange('twoFactorAuth')}
            />
            
            <Checkbox
              id="data-sharing"
              label="Compartir datos de uso"
              description="Ayúdanos a mejorar el servicio compartiendo datos anónimos"
              checked={settings.dataSharing}
              onChange={handleSettingChange('dataSharing')}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
```

### Ejemplo 4: Checkbox Deshabilitado

```tsx
import { Checkbox } from '@/ui/atoms/Checkbox';

function DisabledCheckboxExample() {
  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-sm">
      <h2 className="text-xl font-bold mb-4">Estados del Checkbox</h2>
      
      <div className="space-y-4">
        <Checkbox
          id="enabled"
          label="Checkbox habilitado"
          description="Este checkbox está habilitado y se puede interactuar"
          checked={false}
          onChange={(checked) => console.log('Enabled:', checked)}
        />
        
        <Checkbox
          id="disabled-unchecked"
          label="Checkbox deshabilitado (no marcado)"
          description="Este checkbox está deshabilitado y no se puede interactuar"
          checked={false}
          disabled={true}
        />
        
        <Checkbox
          id="disabled-checked"
          label="Checkbox deshabilitado (marcado)"
          description="Este checkbox está deshabilitado pero marcado"
          checked={true}
          disabled={true}
        />
      </div>
    </div>
  );
}
```

## Estados Visuales

| Estado | Descripción | Estilo Visual |
|--------|-------------|---------------|
| **Unchecked** | Estado inicial, no seleccionado | Borde gris, fondo blanco |
| **Checked** | Estado seleccionado | Gradiente azul, checkmark blanco |
| **Disabled** | No interactuable | Opacidad reducida, cursor no permitido |
| **Hover** | Al pasar el mouse | Borde azul, sombra sutil |
| **Focus** | Al navegar con teclado | Anillo de enfoque azul |

## Accesibilidad

- ✅ Uso correcto de `id` y `htmlFor` para asociar label
- ✅ Navegación por teclado (Tab, Space)
- ✅ Estados ARIA apropiados
- ✅ Descripción asociada con `aria-describedby`
- ✅ Contraste adecuado en todos los estados
- ✅ Soporte para lectores de pantalla

## Consideraciones de UX

- Las descripciones ayudan a los usuarios a entender las opciones
- Los estados visuales deben ser claros y consistentes
- Los checkboxes deshabilitados deben ser claramente distinguibles
- Las animaciones suaves mejoran la percepción de respuesta
- Agrupa checkboxes relacionados lógicamente

## Estilos y Personalización

El componente utiliza clases de Tailwind CSS con efectos avanzados:

- **Gradientes**: `bg-gradient-to-br from-blue-500 to-blue-600`
- **Sombras**: `shadow-lg shadow-blue-500/25`
- **Transiciones**: `transition-all duration-200 ease-in-out`
- **Estados hover**: `hover:shadow-md hover:scale-105`
- **Modo oscuro**: Soporte completo con clases `dark:`

## Dependencias

- React 18+
- Tailwind CSS
