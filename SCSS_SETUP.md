# SCSS Setup Guide for Stencil

This guide explains how to use SCSS features in your Stencil project.

## What's Been Set Up

### 1. Dependencies
- `sass` package installed for SCSS compilation
- Stencil configuration updated to support SCSS

### 2. File Structure
```
src/
├── styles/
│   ├── variables.scss      # Design tokens and variables
│   ├── mixins.scss         # Reusable SCSS mixins
│   └── main.scss          # Global styles and imports
└── components/
    └── my-component/
        └── my-component.scss  # Component-specific SCSS
```

## SCSS Features Available

### Variables
```scss
$primary-color: #007bff;
$spacing-md: 1rem;
$font-family-base: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
```

### Mixins
```scss
@mixin flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}

@mixin respond-to($breakpoint) {
  @if $breakpoint == md {
    @media (min-width: 768px) { @content; }
  }
}
```

### Nesting
```scss
.card {
  background: white;
  
  .card-header {
    font-weight: bold;
    
    &:hover {
      color: $primary-color;
    }
  }
}
```

### Mathematical Operations
```scss
.col-6 {
  flex: 0 0 percentage(6 / 12); // 50%
  max-width: percentage(6 / 12);
}
```

### Loops
```scss
@for $i from 1 through 12 {
  .col-#{$i} {
    flex: 0 0 percentage($i / 12);
  }
}
```

### Functions
```scss
.btn-primary {
  background-color: $primary-color;
  
  &:hover {
    background-color: darken($primary-color, 10%);
  }
}
```

## Usage Examples

### In Components
```tsx
@Component({
  tag: 'my-component',
  styleUrl: 'my-component.scss', // Use .scss extension
  shadow: true,
})
```

### Importing Variables and Mixins
```scss
@import '../../styles/variables';
@import '../../styles/mixins';

:host {
  @include flex-center();
  color: $primary-color;
}
```

### Responsive Design
```scss
.title {
  font-size: 1.5rem;
  
  @include respond-to(md) {
    font-size: 2rem;
  }
  
  @include respond-to(lg) {
    font-size: 2.5rem;
  }
}
```

## Available Utility Classes

### Buttons
- `.btn` - Base button
- `.btn-primary`, `.btn-secondary`, `.btn-success`, `.btn-danger`
- `.btn-lg`, `.btn-sm` - Size variants

### Layout
- `.container` - Centered container with max-width
- `.row` - Flexbox row
- `.col`, `.col-1` through `.col-12` - Grid columns

### Typography
- `.text-center`, `.text-left`, `.text-right`
- `.heading` mixins for consistent typography

### Cards
- `.card` - Card container
- `.card-header`, `.card-body`, `.card-footer`

## Building and Development

### Development
```bash
npm start
```
This will compile SCSS to CSS and watch for changes.

### Production Build
```bash
npm run build
```
This will compile and minify all SCSS files.

## Best Practices

1. **Use Variables**: Define colors, spacing, and typography in `variables.scss`
2. **Create Mixins**: Build reusable patterns in `mixins.scss`
3. **Organize Imports**: Import variables and mixins at the top of component SCSS files
4. **Nest Selectively**: Don't nest deeper than 3-4 levels
5. **Use & Selector**: Leverage the parent selector for modifiers and states

## Troubleshooting

### SCSS Not Compiling
- Ensure `sass` package is installed
- Check that file extensions are `.scss`
- Verify Stencil configuration includes the sass plugin

### Import Errors
- Use relative paths from component to styles directory
- Ensure file names match exactly (case-sensitive)

### Build Issues
- Clear the `dist/` and `www/` directories
- Restart the development server

## Additional Resources

- [Sass Documentation](https://sass-lang.com/documentation)
- [Stencil CSS Documentation](https://stenciljs.com/docs/styling)
- [CSS Custom Properties with SCSS](https://sass-lang.com/documentation/values/maps)
