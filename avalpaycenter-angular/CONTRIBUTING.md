# Contributing to AvalPayCenter Angular

## Code Style

### TypeScript

- Use TypeScript strict mode
- Always specify types explicitly
- Use interfaces for data models
- Prefer `const` over `let`
- Use arrow functions for callbacks

```typescript
// Good
const calculateTotal = (items: CartItem[]): number => {
  return items.reduce((sum, item) => sum + item.price, 0);
};

// Bad
function calculateTotal(items) {
  var total = 0;
  for (var i = 0; i < items.length; i++) {
    total += items[i].price;
  }
  return total;
}
```

### Angular Components

- Use standalone components
- Implement OnPush change detection when possible
- Keep components small and focused
- Use smart/dumb component pattern

```typescript
@Component({
  selector: 'app-example',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  template: `...`,
  styleUrls: ['./example.component.scss']
})
export class ExampleComponent {}
```

### SCSS

- Use BEM naming convention
- Scope styles to component
- Use CSS variables for theming
- Mobile-first approach

```scss
.component {
  &__element {
    property: value;
    
    @media (min-width: 768px) {
      property: larger-value;
    }
  }
  
  &--modifier {
    property: modified-value;
  }
}
```

### Accessibility

- Always include alt text for images
- Use semantic HTML
- Include ARIA labels when needed
- Ensure keyboard navigation works
- Maintain WCAG 2.1 AA compliance

## Git Workflow

### Branch Naming

```
feature/short-description
bugfix/short-description
hotfix/short-description
refactor/short-description
```

### Commit Messages

Follow conventional commits:

```
feat: add new payment method component
fix: resolve header navigation issue on mobile
docs: update README with installation instructions
style: format code according to style guide
refactor: simplify search bar logic
test: add unit tests for button component
chore: update dependencies
```

## Pull Request Process

1. Create a feature branch from `main`
2. Make your changes following the style guide
3. Write/update tests for your changes
4. Ensure all tests pass
5. Update documentation if needed
6. Create a PR with clear description
7. Request review from maintainers

## Testing

- Write unit tests for all components
- Aim for >80% code coverage
- Test accessibility features
- Test responsive behavior

```typescript
describe('ComponentName', () => {
  it('should render correctly', () => {
    // Test implementation
  });
  
  it('should handle user interaction', () => {
    // Test implementation
  });
});
```

## Questions?

Open an issue for questions or clarifications.
