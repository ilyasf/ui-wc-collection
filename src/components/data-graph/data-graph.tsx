import { Component, Host, h, Prop, State, Watch, Element } from '@stencil/core';

interface DataPoint {
  x: number;
  y: number;
}

@Component({
  tag: 'data-graph',
  styleUrl: 'data-graph.scss',
  shadow: true,
})
export class DataGraph {
  @Element() el: HTMLElement;
  
  @Prop() dataUrl?: string;
  @Prop() xAxisName: string = 'X Axis';
  @Prop() yAxisName: string = 'Y Axis';
  @Prop() color: string = '#007bff';
  @Prop() xStep: number = 5;
  @Prop() yStep: number = 5;
  
  @State() data: DataPoint[] = [];
  @State() loading: boolean = false;
  @State() error: string = '';
  @State() xMin: number = 0;
  @State() xMax: number = 0;
  @State() yMin: number = 0;
  @State() yMax: number = 0;
  
  private canvasRef: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  
  @Watch('dataUrl')
  async onDataUrlChange() {
    if (this.dataUrl) {
      await this.fetchData();
    }
  }
  
  async componentWillLoad() {
    if (this.dataUrl) {
      await this.fetchData();
    }
  }
  
  async fetchData() {
    if (!this.dataUrl) return;
    
    this.loading = true;
    this.error = '';
    
    try {
      const response = await fetch(this.dataUrl);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const rawData = await response.json();
      
      // Parse the data array format [[x,y], [x2,y2], ...]
      if (Array.isArray(rawData)) {
        this.data = rawData.map(([x, y]) => ({ x: Number(x), y: Number(y) }));
      } else {
        throw new Error('Invalid data format. Expected array of [x,y] pairs.');
      }
      
      this.calculateBounds();
      this.renderGraph();
    } catch (err) {
      this.error = err.message;
      console.error('Error fetching data:', err);
    } finally {
      this.loading = false;
    }
  }
  
  private calculateBounds() {
    if (this.data.length === 0) return;
    
    this.xMin = Math.min(...this.data.map(d => d.x));
    this.xMax = Math.max(...this.data.map(d => d.x));
    this.yMin = Math.min(...this.data.map(d => d.y));
    this.yMax = Math.max(...this.data.map(d => d.y));
    
    // Add some padding
    const xPadding = (this.xMax - this.xMin) * 0.1;
    const yPadding = (this.yMax - this.yMin) * 0.1;
    
    this.xMin -= xPadding;
    this.xMax += xPadding;
    this.yMin -= yPadding;
    this.yMax += yPadding;
  }
  
  private renderGraph() {
    if (!this.canvasRef || !this.ctx || this.data.length === 0) return;
    
    const canvas = this.canvasRef;
    const ctx = this.ctx;
    const width = canvas.width;
    const height = canvas.height;
    
    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    
    // Set background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
    
    // Calculate scales
    const xScale = (width - 80) / (this.xMax - this.xMin);
    const yScale = (height - 80) / (this.yMax - this.yMin);
    
    // Draw grid
    this.drawGrid(ctx, width, height, xScale, yScale);
    
    // Draw axes
    this.drawAxes(ctx, width, height, xScale, yScale);
    
    // Draw data points and line
    this.drawData(ctx, xScale, yScale);
  }
  
  private drawGrid(ctx: CanvasRenderingContext2D, width: number, height: number, xScale: number, yScale: number) {
    ctx.strokeStyle = '#e0e0e0';
    ctx.lineWidth = 1;
    
    // Vertical grid lines
    for (let x = this.xMin; x <= this.xMax; x += this.xStep) {
      const canvasX = 60 + (x - this.xMin) * xScale;
      ctx.beginPath();
      ctx.moveTo(canvasX, 20);
      ctx.lineTo(canvasX, height - 40);
      ctx.stroke();
    }
    
    // Horizontal grid lines
    for (let y = this.yMin; y <= this.yMax; y += this.yStep) {
      const canvasY = height - 40 - (y - this.yMin) * yScale;
      ctx.beginPath();
      ctx.moveTo(60, canvasY);
      ctx.lineTo(width - 20, canvasY);
      ctx.stroke();
    }
  }
  
  private drawAxes(ctx: CanvasRenderingContext2D, width: number, height: number, xScale: number, yScale: number) {
    ctx.strokeStyle = '#333333';
    ctx.lineWidth = 2;
    ctx.fillStyle = '#333333';
    ctx.font = '12px Arial';
    
    // X-axis
    ctx.beginPath();
    ctx.moveTo(60, height - 40);
    ctx.lineTo(width - 20, height - 40);
    ctx.stroke();
    
    // Y-axis
    ctx.beginPath();
    ctx.moveTo(60, 20);
    ctx.lineTo(60, height - 40);
    ctx.stroke();
    
    // X-axis labels
    for (let x = this.xMin; x <= this.xMax; x += this.xStep) {
      const canvasX = 60 + (x - this.xMin) * xScale;
      ctx.fillText(x.toString(), canvasX - 10, height - 20);
    }
    
    // Y-axis labels
    for (let y = this.yMin; y <= this.yMax; y += this.yStep) {
      const canvasY = height - 40 - (y - this.yMin) * yScale;
      ctx.fillText(y.toString(), 10, canvasY + 4);
    }
    
    // Axis names
    ctx.font = 'bold 14px Arial';
    ctx.fillText(this.xAxisName, width / 2, height - 10);
    
    ctx.save();
    ctx.translate(20, height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText(this.yAxisName, 0, 0);
    ctx.restore();
  }
  
  private drawData(ctx: CanvasRenderingContext2D, xScale: number, yScale: number) {
    if (this.data.length === 0) return;
    
    ctx.strokeStyle = this.color;
    ctx.fillStyle = this.color;
    ctx.lineWidth = 2;
    
    // Draw line connecting points
    ctx.beginPath();
    const firstPoint = this.data[0];
    const firstX = 60 + (firstPoint.x - this.xMin) * xScale;
    const firstY = this.canvasRef.height - 40 - (firstPoint.y - this.yMin) * yScale;
    ctx.moveTo(firstX, firstY);
    
    for (let i = 1; i < this.data.length; i++) {
      const point = this.data[i];
      const x = 60 + (point.x - this.xMin) * xScale;
      const y = this.canvasRef.height - 40 - (point.y - this.yMin) * yScale;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
    
    // Draw data points
    for (const point of this.data) {
      const x = 60 + (point.x - this.xMin) * xScale;
      const y = this.canvasRef.height - 40 - (point.y - this.yMin) * yScale;
      
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, 2 * Math.PI);
      ctx.fill();
    }
  }
  
  private onCanvasRef = (el: HTMLCanvasElement) => {
    this.canvasRef = el;
    if (el) {
      this.ctx = el.getContext('2d');
      // Set canvas size
      el.width = 600;
      el.height = 400;
      if (this.data.length > 0) {
        this.renderGraph();
      }
    }
  };
  
  render() {
    return (
      <Host>
        <div class="graph-container">
          <div class="graph-header">
            <h3>Data Graph</h3>
            {this.dataUrl && (
              <div class="data-info">
                <span class="data-url">Data: {this.dataUrl}</span>
                <span class="data-count">Points: {this.data.length}</span>
              </div>
            )}
          </div>
          
          {this.loading && (
            <div class="loading">
              <div class="spinner"></div>
              <span>Loading data...</span>
            </div>
          )}
          
          {this.error && (
            <div class="error">
              <span>Error: {this.error}</span>
            </div>
          )}
          
          {!this.loading && !this.error && (
            <div class="canvas-container">
              <canvas ref={this.onCanvasRef}></canvas>
            </div>
          )}
          
          {this.data.length > 0 && (
            <div class="graph-stats">
              <div class="stat">
                <span class="stat-label">X Range:</span>
                <span class="stat-value">{this.xMin.toFixed(2)} - {this.xMax.toFixed(2)}</span>
              </div>
              <div class="stat">
                <span class="stat-label">Y Range:</span>
                <span class="stat-value">{this.yMin.toFixed(2)} - {this.yMax.toFixed(2)}</span>
              </div>
              <div class="stat">
                <span class="stat-label">Data Points:</span>
                <span class="stat-value">{this.data.length}</span>
              </div>
            </div>
          )}
        </div>
      </Host>
    );
  }
}
