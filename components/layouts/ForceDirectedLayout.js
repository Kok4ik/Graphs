
import { BaseLayout } from './BaseLayout.js';

export class ForceDirectedLayout extends BaseLayout {
  calculateLayout() {
    this.reset();
    this.prepareVertices();
    
    while (!this.isFinished()) {
      this.forceDirectedIteration();
      this.cool();
    }
    
    this.fitToCanvas();
    
    if (!this.validateLayout()) {
      console.warn('ForceDirectedLayout: Invalid layout detected, recalculating...');
      this.calculateLayout(); 
    }
  }

  forceDirectedIteration() {
    const vertices = Array.from(this.engine.vertices.values());
    const k = this.getOptimalDistance();
    const repulsionForce = k * k;
    const attractionForce = k;

    for (let i = 0; i < vertices.length; i++) {
      if (vertices[i].data.fixed) continue;
      
      let fx = 0, fy = 0;
      
      
      for (let j = 0; j < vertices.length; j++) {
        if (i === j) continue;
        
        const dx = vertices[i].x - vertices[j].x;
        const dy = vertices[i].y - vertices[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy) || 0.1;
        
        const force = repulsionForce / (distance * distance);
        fx += (dx / distance) * force;
        fy += (dy / distance) * force;
      }
      
      
      const neighbors = this.engine.adjacencyList.get(vertices[i].id) || new Set();
      for (const neighborId of neighbors) {
        const neighbor = this.engine.vertices.get(neighborId);
        const dx = vertices[i].x - neighbor.x;
        const dy = vertices[i].y - neighbor.y;
        const distance = Math.sqrt(dx * dx + dy * dy) || 0.1;
        
        const force = distance / attractionForce;
        fx -= (dx / distance) * force;
        fy -= (dy / distance) * force;
      }
      
      
      vertices[i].x += fx * 0.1 * this.temperature;
      vertices[i].y += fy * 0.1 * this.temperature;
      
      this.constrainToCanvas(vertices[i]);
    }
  }

  calculateEnergy() {
    const vertices = Array.from(this.engine.vertices.values());
    let energy = 0;
    const k = this.getOptimalDistance();
    
    for (let i = 0; i < vertices.length; i++) {
      for (let j = i + 1; j < vertices.length; j++) {
        const dx = vertices[i].x - vertices[j].x;
        const dy = vertices[i].y - vertices[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        
        energy += (k * k) / distance;
      }
    }
    
    
    for (const edge of this.engine.edges) {
      const v1 = this.engine.vertices.get(edge.source);
      const v2 = this.engine.vertices.get(edge.target);
      const dx = v1.x - v2.x;
      const dy = v1.y - v2.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      energy += (distance * distance) / k;
    }
    
    return energy;
  }
}