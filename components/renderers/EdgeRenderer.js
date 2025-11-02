
export class EdgeRenderer {
  constructor(ctx, options) {
    this.ctx = ctx;
    this.options = options;
  }

  render(edges, vertices, selectedEdge = null, path = null) {
    this.ctx.strokeStyle = this.options.edgeColor;
    this.ctx.lineWidth = this.options.edgeWidth;
    this.ctx.font = '12px Arial';
    this.ctx.fillStyle = this.options.edgeColor;

    
    for (const edge of edges) {
      this.renderSingleEdge(edge, vertices, edge === selectedEdge);
    }

    
    if (path && path.length > 1) {
      this.renderPath(path, vertices);
    }
  }

  renderSingleEdge(edge, vertices, isSelected = false) {
    const sourceVertex = vertices.get(edge.source);
    const targetVertex = vertices.get(edge.target);

    if (!sourceVertex || !targetVertex) return;

    
    if (isSelected) {
      this.ctx.strokeStyle = '#e74c3c';
      this.ctx.lineWidth = this.options.edgeWidth + 2;
    } else {
      this.ctx.strokeStyle = this.options.edgeColor;
      this.ctx.lineWidth = this.options.edgeWidth;
    }

    
    this.ctx.beginPath();
    this.ctx.moveTo(sourceVertex.x, sourceVertex.y);
    this.ctx.lineTo(targetVertex.x, targetVertex.y);
    this.ctx.stroke();

    
    const midX = (sourceVertex.x + targetVertex.x) / 2;
    const midY = (sourceVertex.y + targetVertex.y) / 2;
    
    this.ctx.fillText(edge.weight.toString(), midX, midY - 5);

    
    if (edge.directed) {
      this.drawArrow(sourceVertex, targetVertex);
    }
  }

  renderPath(path, vertices) {
    this.ctx.strokeStyle = '#27ae60';
    this.ctx.lineWidth = 4;
    
    for (let i = 0; i < path.length - 1; i++) {
      const source = vertices.get(path[i]);
      const target = vertices.get(path[i + 1]);
      
      if (source && target) {
        this.ctx.beginPath();
        this.ctx.moveTo(source.x, source.y);
        this.ctx.lineTo(target.x, target.y);
        this.ctx.stroke();
      }
    }
  }

  drawArrow(source, target) {
    const headLength = 10;
    const dx = target.x - source.x;
    const dy = target.y - source.y;
    const angle = Math.atan2(dy, dx);
    
    const arrowX = target.x - this.options.vertexRadius * Math.cos(angle);
    const arrowY = target.y - this.options.vertexRadius * Math.sin(angle);
    
    this.ctx.beginPath();
    this.ctx.moveTo(arrowX, arrowY);
    this.ctx.lineTo(
      arrowX - headLength * Math.cos(angle - Math.PI / 6),
      arrowY - headLength * Math.sin(angle - Math.PI / 6)
    );
    this.ctx.moveTo(arrowX, arrowY);
    this.ctx.lineTo(
      arrowX - headLength * Math.cos(angle + Math.PI / 6),
      arrowY - headLength * Math.sin(angle + Math.PI / 6)
    );
    this.ctx.stroke();
  }
}