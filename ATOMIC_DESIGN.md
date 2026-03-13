# Atomic Design Structure

This project follows the Atomic Design methodology by Brad Frost, organizing components into five distinct levels:

## 📁 Folder Structure

```
src/
├── components/
│   ├── atoms/           # Basic building blocks
│   ├── molecules/       # Groups of atoms functioning together
│   ├── organisms/       # Groups of molecules forming distinct sections
│   ├── templates/       # Page-level objects providing structure
│   └── index.ts         # Central export file
├── pages/               # Actual pages (instances of templates)
├── hooks/               # Custom React hooks
├── services/            # API and external service calls
├── utils/               # Utility functions
└── types.ts             # TypeScript type definitions
```

## 🔬 Component Hierarchy

### Atoms
Basic HTML elements and fundamental UI components:
- `Button` - Reusable button with variants and sizes
- `NavLink` - Navigation link component with active states
- `Brand` - Brand/logo component for navigation
- `Container` - Bootstrap container wrapper

### Molecules
Simple groups of atoms functioning together:
- `NavList` - List of navigation links
- `LoadingSpinner` - Loading indicator with customizable variants
- `ErrorMessage` - Basic error display component
- `ErrorAlert` - Comprehensive error alert with retry functionality
- `PageContainer` - Page wrapper with responsive grid
- `InfoAlert` - Information display alert

### Organisms
Complex UI components composed of groups of molecules:
- `Navigation` - Complete navigation bar with brand and menu items

### Templates
Page-level objects that provide structure:
- `MainLayout` - Main page layout with navigation and content area

### Pages
Specific instances of templates with real content:
- `HomePage` - Home page implementation
- `FeedsPage` - Feeds page implementation
- `NotFound` - 404 error page

## 🎯 Usage Examples

### Using Atoms
```tsx
import { Button, Container } from '../components/atoms';

<Container>
  <Button variant="primary" onClick={handleClick}>
    Click me
  </Button>
</Container>
```

### Using Molecules
```tsx
import { ErrorAlert, PageContainer } from '../components/molecules';

<PageContainer>
  <ErrorAlert 
    title="Configuration Error"
    message={errorMessage}
    onRetry={() => window.location.reload()}
  />
</PageContainer>
```

### Using Templates
```tsx
import { MainLayout } from '../components/templates';

<MainLayout brandText="My App">
  <YourPageContent />
</MainLayout>
```

## 🚀 Benefits

1. **Reusability**: Components can be easily reused across different parts of the application
2. **Consistency**: Maintains design consistency throughout the application
3. **Maintainability**: Changes to base components propagate throughout the app
4. **Testability**: Smaller components are easier to test in isolation
5. **Scalability**: Clear hierarchy makes it easy to add new components
6. **Documentation**: Self-documenting structure makes onboarding easier

## 📝 Best Practices

1. **Start Small**: Always build atoms first, then combine into molecules
2. **Single Responsibility**: Each component should have one clear purpose
3. **Prop Interfaces**: Use TypeScript interfaces for all component props
4. **Default Props**: Provide sensible defaults for optional props
5. **Composition over Inheritance**: Favor composition patterns
6. **Export Strategy**: Use index files for clean imports

## 🔄 Migration Notes

The following components have been refactored into the atomic design structure:

- `Layout.tsx` → `MainLayout` template + `Navigation` organism
- `nav.tsx` → `Navigation` organism + `NavList` molecule + navigation atoms
- Error handling in pages → `ErrorAlert` molecule
- Container structures → `PageContainer` molecule

## 🎨 Styling

Components use Bootstrap classes but are structured to easily support:
- CSS Modules
- Styled Components
- Emotion
- Tailwind CSS

The atomic structure makes it easy to swap out styling approaches without affecting component logic.
