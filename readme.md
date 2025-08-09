[![Built With Stencil](https://img.shields.io/badge/-Built%20With%20Stencil-16161d.svg?logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz4KPCEtLSBHZW5lcmF0b3I6IEFkb2JlIElsbHVzdHJhdG9yIDE5LjIuMSwgU1ZHIEV4cG9ydCBQbHVnLUluIC4gU1ZHIFZlcnNpb246IDYuMDAgQnVpbGQgMCkgIC0tPgo8c3ZnIHZlcnNpb249IjEuMSIgaWQ9IkxheWVyXzEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHg9IjBweCIgeT0iMHB4IgoJIHZpZXdCb3g9IjAgMCA1MTIgNTEyIiBzdHlsZT0iZW5hYmxlLWJhY2tncm91bmQ6bmV3IDAgMCA1MTIgNTEyOyIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI%2BCjxzdHlsZSB0eXBlPSJ0ZXh0L2NzcyI%2BCgkuc3Qwe2ZpbGw6I0ZGRkZGRjt9Cjwvc3R5bGU%2BCjxwYXRoIGNsYXNzPSJzdDAiIGQ9Ik00MjQuNywzNzMuOWMwLDM3LjYtNTUuMSw2OC42LTkyLjcsNjguNkgxODAuNGMtMzcuOSwwLTkyLjctMzAuNy05Mi43LTY4LjZ2LTMuNmgzMzYuOVYzNzMuOXoiLz4KPHBhdGggY2xhc3M9InN0MCIgZD0iTTQyNC43LDI5Mi4xSDE4MC40Yy0zNy42LDAtOTIuNy0zMS05Mi43LTY4LjZ2LTMuNkgzMzJjMzcuNiwwLDkyLjcsMzEsOTIuNyw2OC42VjI5Mi4xeiIvPgo8cGF0aCBjbGFzcz0iInN0MCIgZD0iTTQyNC43LDE0MS43SDg3LjN2LTMuNmMwLTM3LjYsNTQuOC02OC42LDkyLjctNjguNkgzMzJjMzcuOSwwLDkyLjcsMzAuNyw5Mi43LDY4LjZWMTQxLjd6Ii8%2BCjwvc3ZnPgo%3D&colorA=16161d&style=flat-square)](https://stenciljs.com)

# Stencil Components with SCSS

> A Stencil project featuring web components with SCSS styling capabilities and a data visualization component.

This project demonstrates how to build modern web components using Stencil.js with SCSS preprocessing for enhanced styling workflows.

## Features

- **SCSS Integration**: Full SCSS support with variables, mixins, and nesting
- **Data Graph Component**: Interactive data visualization component
- **Global Design System**: Consistent styling with reusable variables and mixins
- **Modern Web Components**: Built with Stencil.js for cross-framework compatibility

## Components

### Data Graph Component (`<data-graph>`)

A powerful data visualization component that renders graphs from JSON data.

**Features:**
- Fetches data from URLs in `[[x,y],[x2,y2],...,[xn,yn]]` format
- Customizable axes labels, colors, and step intervals
- Responsive canvas-based rendering
- Loading states and error handling
- Interactive statistics display

**Properties:**
- `data-url`: URL to fetch JSON data
- `x-axis-name`: Label for X-axis
- `y-axis-name`: Label for Y-axis
- `color`: Graph color (default: #007bff)
- `x-step`: X-axis step interval (default: 5)
- `y-step`: Y-axis step interval (default: 5)

**Usage:**
```html
<data-graph 
  data-url="https://api.example.com/data"
  x-axis-name="Time"
  y-axis-name="Value"
  color="#ff6b6b"
  x-step="10"
  y-step="5">
</data-graph>
```

## SCSS Architecture

### Global Styles (`src/styles/`)
- **`variables.scss`**: Color palette, typography, spacing, breakpoints
- **`mixins.scss`**: Responsive design, flexbox, buttons, animations
- **`main.scss`**: Global styles and utility classes

### Component Styles
- Each component has its own `.scss` file
- Components can import global variables and mixins using `@use`
- Consistent design system across all components

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation
```bash
npm install
```

### Development
```bash
npm start
```

### Build
```bash
npm run build
```

### Testing
```bash
npm test
```

## Project Structure

```
src/
├── components/
│   └── data-graph/          # Data visualization component
│       ├── data-graph.tsx   # Component logic
│       ├── data-graph.scss  # Component styles
│       └── readme.md        # Component documentation
├── styles/                   # Global SCSS files
│   ├── variables.scss       # Design system variables
│   ├── mixins.scss          # Reusable mixins
│   └── main.scss            # Global styles
├── index.html               # Demo page
└── index.ts                 # Entry point
```

## SCSS Features

### Variables
```scss
$primary-color: #007bff;
$spacing-md: 1rem;
$border-radius: 0.375rem;
```

### Mixins
```scss
@include flex-center;
@include respond-to(md);
@include transition(transform, 0.2s, ease);
```

### Nesting
```scss
.component {
  .header {
    .title {
      color: $primary-color;
    }
  }
}
```

## Browser Support

This project generates web components that work in all modern browsers supporting:
- Custom Elements v1
- Shadow DOM v1
- ES2015+ features

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.