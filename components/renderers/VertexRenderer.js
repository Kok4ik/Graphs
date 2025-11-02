
export class VertexRenderer {
  constructor(ctx, options) {
    this.ctx = ctx;
    this.options = options;
  }

  render(vertices, selectedVertex = null) {
    for (const [id, vertex] of vertices) {
      this.renderSingleVertex(vertex, id === selectedVertex);
    }
  }

  renderSingleVertex(vertex, isSelected = false) {
    
    if (isSelected) {
      this.ctx.fillStyle = '#e74c3c';
      this.ctx.strokeStyle = '#c0392b';
      this.ctx.lineWidth = 3;
    } else {
      this.ctx.fillStyle = this.options.vertexColor;
      this.ctx.strokeStyle = this.options.vertexColor;
      this.ctx.lineWidth = 1;
    }

    
    this.ctx.beginPath();
    this.ctx.arc(vertex.x, vertex.y, this.options.vertexRadius, 0, 2 * Math.PI);
    this.ctx.fill();
    this.ctx.stroke();

    
    this.ctx.fillStyle = this.options.textColor;
    this.ctx.font = 'bold 14px Arial';
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    
    if (this.options.vertexType === 'image' && vertex.data.image) {
      
      this.renderVertexImage(vertex);
    } else {
      
      this.ctx.fillText(vertex.data.label, vertex.x, vertex.y);
    }
  }

  renderVertexImage(vertex) {
    
    this.ctx.fillText('IMG', vertex.x, vertex.y);
    
    
    
    
    
    
  }
}