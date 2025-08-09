# Data Graph Component

A powerful Stencil web component for rendering data visualizations with automatic data fetching, customizable styling, and responsive design.

## Features

- **Automatic Data Fetching**: Fetches data from URLs and parses JSON arrays
- **Canvas-based Rendering**: High-performance drawing using HTML5 Canvas
- **Customizable Properties**: Configurable colors, axis names, and grid steps
- **Responsive Design**: Adapts to different screen sizes
- **Error Handling**: Graceful error handling with user-friendly messages
- **Loading States**: Visual feedback during data fetching
- **SCSS Styling**: Modern styling with CSS variables and responsive breakpoints

## Data Format

The component expects data in the following JSON format:

```json
[
  [x1, y1],
  [x2, y2],
  [x3, y3],
  ...
  [xn, yn]
]
```

Where each `[x, y]` pair represents a data point on the graph.

## Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `dataUrl` | `string` | - | URL to fetch JSON data from |
| `xAxisName` | `string` | `'X Axis'` | Label for the X-axis |
| `yAxisName` | `string` | `'Y Axis'` | Label for the Y-axis |
| `color` | `string` | `'#007bff'` | Color for graph line and points |
| `xStep` | `number` | `5` | Step size for X-axis grid lines |
| `yStep` | `number` | `5` | Step size for Y-axis grid lines |

## Usage

### Basic Usage

```html
<data-graph 
  data-url="https://api.example.com/data"
  x-axis-name="Time"
  y-axis-name="Temperature">
</data-graph>
```

### Custom Configuration

```html
<data-graph 
  data-url="https://api.example.com/sales"
  x-axis-name="Month"
  y-axis-name="Revenue"
  color="#e74c3c"
  x-step="2"
  y-step="1000">
</data-graph>
```

### Multiple Graphs

```html
<!-- Temperature Graph -->
<data-graph 
  data-url="https://api.example.com/temperature"
  x-axis-name="Hour"
  y-axis-name="°C"
  color="#ff6b6b">
</data-graph>

<!-- Humidity Graph -->
<data-graph 
  data-url="https://api.example.com/humidity"
  x-axis-name="Hour"
  y-axis-name="%"
  color="#4ecdc4">
</data-graph>
```

## Component Structure

The component renders:

1. **Header**: Component title and data information
2. **Loading State**: Spinner and loading message
3. **Error State**: Error message if data fetching fails
4. **Canvas**: The actual graph visualization
5. **Statistics**: Data range and point count information

## Styling

The component uses SCSS with:

- **CSS Variables**: Consistent color scheme and spacing
- **Responsive Breakpoints**: Mobile-first design approach
- **Hover Effects**: Interactive elements with smooth transitions
- **Grid Layout**: Flexible statistics display
- **Typography**: Consistent font hierarchy

### Custom Styling

You can customize the appearance by overriding CSS custom properties:

```css
data-graph {
  --graph-primary: #your-color;
  --graph-border-radius: 8px;
  --graph-shadow: 0 4px 8px rgba(0,0,0,0.1);
}
```

## Error Handling

The component handles various error scenarios:

- **Network Errors**: Failed HTTP requests
- **Data Format Errors**: Invalid JSON or data structure
- **Empty Data**: No data points to render

## Performance Features

- **Canvas Rendering**: Hardware-accelerated drawing
- **Efficient Updates**: Only re-renders when necessary
- **Memory Management**: Proper cleanup of resources
- **Responsive Canvas**: Adapts to container size

## Browser Support

- **Modern Browsers**: Chrome, Firefox, Safari, Edge
- **Canvas API**: Full support for HTML5 Canvas
- **ES6+ Features**: Async/await, arrow functions, etc.

## Development

### Building

```bash
npm run build
```

### Development Server

```bash
npm start
```

### Testing

```bash
npm test
```

## Example Data Sources

### Sample API Response

```json
[
  [0, 10],
  [1, 15],
  [2, 8],
  [3, 20],
  [4, 12],
  [5, 18]
]
```

### Real-world Examples

- **Time Series Data**: Stock prices, weather data, sensor readings
- **Analytics**: User metrics, performance data, business KPIs
- **Scientific Data**: Experimental results, measurements, simulations

## Troubleshooting

### Common Issues

1. **CORS Errors**: Ensure your API supports cross-origin requests
2. **Data Format**: Verify data is in the correct `[[x,y], ...]` format
3. **Network Issues**: Check if the URL is accessible
4. **Canvas Size**: Ensure the container has sufficient dimensions

### Debug Mode

Enable console logging for debugging:

```javascript
// Set debug mode
const graph = document.querySelector('data-graph');
graph.setAttribute('debug', 'true');
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details.
