
import { BaseLayout } from './BaseLayout.js';

export class GridLayout extends BaseLayout {
  calculateLayout() {
    const vertices = Array.from(this.engine.vertices.values());
    const movableVertices = vertices.filter(vertex => !vertex.data.fixed);
    const cols = Math.ceil(Math.sqrt(movableVertices.length));
    const cellWidth = this.engine.options.width / (cols + 1);
    const cellHeight = this.engine.options.height / (cols + 1);
    
    movableVertices.forEach((vertex, index) => {
      const row = Math.floor(index / cols);
      const col = index % cols;
      vertex.x = (col + 1) * cellWidth;
      vertex.y = (row + 1) * cellHeight;
    });
    
    this.validateLayout();
  }
}