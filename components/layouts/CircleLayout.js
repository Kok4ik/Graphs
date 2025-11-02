
import { BaseLayout } from './BaseLayout.js';

export class CircleLayout extends BaseLayout {
  calculateLayout() {
    const vertices = Array.from(this.engine.vertices.values());
    const centerX = this.engine.options.width / 2;
    const centerY = this.engine.options.height / 2;
    const radius = Math.min(centerX, centerY) * 0.8;
    
    
    const movableVertices = vertices.filter(vertex => !vertex.data.fixed);
    
    movableVertices.forEach((vertex, index) => {
      const angle = (2 * Math.PI * index) / movableVertices.length;
      vertex.x = centerX + radius * Math.cos(angle);
      vertex.y = centerY + radius * Math.sin(angle);
    });
    
    this.validateLayout();
  }
}