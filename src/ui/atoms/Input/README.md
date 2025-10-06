# Input Component

## Descripción

El componente `Input` es un campo de entrada de texto altamente funcional que incluye validación, filtrado de caracteres, límites de longitud y funcionalidades especiales como mostrar/ocultar contraseñas. Está diseñado para ser seguro, accesible y fácil de usar en formularios complejos.

## Características

- ✅ Validación de patrones con regex
- ✅ Filtrado de caracteres permitidos/prohibidos
- ✅ Límite de longitud configurable
- ✅ Trim automático al perder el focus
- ✅ Soporte para contraseñas con toggle de visibilidad
- ✅ Estados de error visual
- ✅ Diseño responsive
- ✅ Accesibilidad completa
- ✅ Soporte para modo oscuro

## Propiedades

| Propiedad | Tipo | Requerido | Valor por defecto | Descripción |
|-----------|------|-----------|-------------------|-------------|
| `type` | `string` | ❌ | `"text"` | Tipo de input (text, password, email, etc.) |
| `hasError` | `boolean` | ❌ | `false` | Muestra el estado de error visual |
| `className` | `string` | ❌ | - | Clases CSS adicionales |
| `allowedPattern` | `RegExp` | ❌ | - | Patrón regex para caracteres permitidos |
| `disallowedChars` | `string[]` | ❌ | - | Array de caracteres prohibidos |
| `maxLength` | `number` | ❌ | `30` | Longitud máxima del texto |
| `onChange` | `(e: ChangeEvent<HTMLInputElement>) => void` | ❌ | - | Función que se ejecuta al cambiar el valor |
| `onBlur` | `(e: FocusEvent<HTMLInputElement>) => void` | ❌ | - | Función que se ejecuta al perder el focus |

## Uso Básico

```tsx
import { Input } from '@/ui/atoms/Input';

function MyComponent() {
  const [value, setValue] = useState('');

  return (
    <div className="space-y-4">
      <Input
        type="text"
        placeholder="Ingresa tu nombre"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      
      <Input
        type="password"
        placeholder="Contraseña"
        maxLength={50}
      />
    </div>
  );
}
```

## Ejemplos

### Ejemplo 1: Formulario de Registro

```tsx
import { useState } from 'react';
import { Input } from '@/ui/atoms/Input';

function RegistrationForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});

  const handleInputChange = (field) => (e) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
    // Limpiar error cuando el usuario empiece a escribir
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'El nombre es requerido';
    if (!formData.email.includes('@')) newErrors.email = 'Email inválido';
    if (formData.password.length < 8) newErrors.password = 'Mínimo 8 caracteres';
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      console.log('Formulario válido:', formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-sm">
      <h2 className="text-2xl font-bold mb-6">Crear Cuenta</h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nombre completo
          </label>
          <Input
            type="text"
            placeholder="Tu nombre completo"
            value={formData.name}
            onChange={handleInputChange('name')}
            hasError={!!errors.name}
            maxLength={50}
            allowedPattern={/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/}
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <Input
            type="email"
            placeholder="tu@email.com"
            value={formData.email}
            onChange={handleInputChange('email')}
            hasError={!!errors.email}
            maxLength={100}
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Contraseña
          </label>
          <Input
            type="password"
            placeholder="Mínimo 8 caracteres"
            value={formData.password}
            onChange={handleInputChange('password')}
            hasError={!!errors.password}
            maxLength={100}
          />
          {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Confirmar contraseña
          </label>
          <Input
            type="password"
            placeholder="Repite tu contraseña"
            value={formData.confirmPassword}
            onChange={handleInputChange('confirmPassword')}
            hasError={!!errors.confirmPassword}
            maxLength={100}
          />
          {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
        </div>
      </div>

      <button
        type="submit"
        className="w-full mt-6 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
      >
        Crear Cuenta
      </button>
    </form>
  );
}
```

### Ejemplo 2: Inputs con Validaciones Específicas

```tsx
import { useState } from 'react';
import { Input } from '@/ui/atoms/Input';

function ValidatedInputs() {
  const [values, setValues] = useState({
    phone: '',
    username: '',
    creditCard: '',
    website: ''
  });

  const handleChange = (field) => (e) => {
    setValues(prev => ({ ...prev, [field]: e.target.value }));
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-sm space-y-6">
      <h2 className="text-xl font-bold">Inputs Validados</h2>
      
      {/* Teléfono - solo números */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Teléfono
        </label>
        <Input
          type="tel"
          placeholder="+1 (555) 123-4567"
          value={values.phone}
          onChange={handleChange('phone')}
          allowedPattern={/^[\d\s\(\)\-\+]+$/}
          maxLength={20}
        />
        <p className="text-xs text-gray-500 mt-1">Solo números, espacios, paréntesis, guiones y +</p>
      </div>

      {/* Username - sin espacios ni caracteres especiales */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Nombre de usuario
        </label>
        <Input
          type="text"
          placeholder="usuario123"
          value={values.username}
          onChange={handleChange('username')}
          allowedPattern={/^[a-zA-Z0-9_]+$/}
          maxLength={20}
        />
        <p className="text-xs text-gray-500 mt-1">Solo letras, números y guiones bajos</p>
      </div>

      {/* Tarjeta de crédito - solo números */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Número de tarjeta
        </label>
        <Input
          type="text"
          placeholder="1234 5678 9012 3456"
          value={values.creditCard}
          onChange={handleChange('creditCard')}
          allowedPattern={/^[\d\s]+$/}
          maxLength={19}
        />
        <p className="text-xs text-gray-500 mt-1">Solo números y espacios</p>
      </div>

      {/* Website - sin caracteres especiales peligrosos */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Sitio web
        </label>
        <Input
          type="url"
          placeholder="https://ejemplo.com"
          value={values.website}
          onChange={handleChange('website')}
          disallowedChars={['<', '>', '"', "'", '&', ';']}
          maxLength={100}
        />
        <p className="text-xs text-gray-500 mt-1">URL válida sin caracteres especiales</p>
      </div>
    </div>
  );
}
```

### Ejemplo 3: Input de Búsqueda

```tsx
import { useState, useEffect } from 'react';
import { Input } from '@/ui/atoms/Input';

function SearchInput({ onSearch, placeholder = "Buscar..." }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  // Debounce para evitar búsquedas excesivas
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchTerm.trim()) {
        setIsSearching(true);
        onSearch(searchTerm.trim());
        setTimeout(() => setIsSearching(false), 500);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm, onSearch]);

  return (
    <div className="relative">
      <Input
        type="text"
        placeholder={placeholder}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        maxLength={100}
        className="pr-10"
      />
      
      <div className="absolute right-3 top-1/2 -translate-y-1/2">
        {isSearching ? (
          <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
        ) : (
          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        )}
      </div>
    </div>
  );
}

// Uso del componente
function SearchExample() {
  const handleSearch = (term) => {
    console.log('Buscando:', term);
    // Aquí harías la búsqueda real
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <SearchInput 
        onSearch={handleSearch}
        placeholder="Buscar productos..."
      />
    </div>
  );
}
```

### Ejemplo 4: Input con Estado de Error

```tsx
import { useState } from 'react';
import { Input } from '@/ui/atoms/Input';

function ErrorStateExample() {
  const [email, setEmail] = useState('');
  const [hasError, setHasError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const validateEmail = (value) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!value.trim()) {
      setErrorMessage('El email es requerido');
      setHasError(true);
    } else if (!emailRegex.test(value)) {
      setErrorMessage('Formato de email inválido');
      setHasError(true);
    } else {
      setErrorMessage('');
      setHasError(false);
    }
  };

  const handleBlur = () => {
    validateEmail(email);
  };

  const handleChange = (e) => {
    setEmail(e.target.value);
    // Limpiar error cuando el usuario empiece a escribir
    if (hasError) {
      setHasError(false);
      setErrorMessage('');
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-sm">
      <h2 className="text-xl font-bold mb-4">Validación de Email</h2>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Email
        </label>
        <Input
          type="email"
          placeholder="ejemplo@correo.com"
          value={email}
          onChange={handleChange}
          onBlur={handleBlur}
          hasError={hasError}
          maxLength={100}
        />
        {hasError && (
          <p className="text-red-500 text-sm mt-1 flex items-center">
            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {errorMessage}
          </p>
        )}
      </div>
    </div>
  );
}
```

## Tipos de Input Soportados

| Tipo | Descripción | Validación Automática |
|------|-------------|----------------------|
| `text` | Texto general | Ninguna |
| `email` | Dirección de email | Formato básico |
| `password` | Contraseña (con toggle) | Ninguna |
| `tel` | Número de teléfono | Ninguna |
| `url` | URL/website | Formato básico |
| `number` | Números | Solo números |
| `search` | Búsqueda | Ninguna |

## Validaciones Disponibles

### 1. Patrón Permitido (`allowedPattern`)
```tsx
// Solo letras y espacios
<Input allowedPattern={/^[a-zA-Z\s]+$/} />

// Solo números
<Input allowedPattern={/^\d+$/} />

// Email básico
<Input allowedPattern={/^[^\s@]+@[^\s@]+\.[^\s@]+$/} />
```

### 2. Caracteres Prohibidos (`disallowedChars`)
```tsx
// Prohibir caracteres especiales
<Input disallowedChars={['<', '>', '"', "'", '&']} />

// Prohibir espacios
<Input disallowedChars={[' ']} />
```

### 3. Longitud Máxima (`maxLength`)
```tsx
// Limitar a 50 caracteres
<Input maxLength={50} />

// Sin límite (usar con cuidado)
<Input maxLength={1000} />
```

## Estados Visuales

| Estado | Descripción | Estilo Visual |
|--------|-------------|---------------|
| **Normal** | Estado por defecto | Borde gris, fondo blanco |
| **Focus** | Al hacer clic o tab | Borde azul, anillo de enfoque |
| **Error** | Cuando `hasError={true}` | Fondo rojo claro, borde rojo |
| **Disabled** | Cuando está deshabilitado | Opacidad reducida, cursor no permitido |

## Funcionalidades Especiales

### Toggle de Contraseña
- Se activa automáticamente cuando `type="password"`
- Muestra/oculta el texto de la contraseña
- Íconos de ojo abierto/cerrado

### Trim Automático
- Elimina espacios en blanco al inicio y final al perder el focus
- Útil para evitar errores de validación por espacios

### Filtrado en Tiempo Real
- Los caracteres no permitidos se bloquean inmediatamente
- No se pueden escribir caracteres que no cumplan las reglas

## Accesibilidad

- ✅ Uso correcto de `aria-label` y `aria-describedby`
- ✅ Navegación por teclado
- ✅ Focus management
- ✅ Screen reader friendly
- ✅ Estados de error claramente indicados
- ✅ Contraste adecuado en todos los estados

## Consideraciones de UX

- Proporciona feedback inmediato para validaciones
- Usa placeholder text descriptivo
- Limita la longitud apropiadamente
- Los mensajes de error deben ser claros y útiles
- Considera el contexto de uso al elegir validaciones

## Dependencias

- React 18+
- Tailwind CSS
