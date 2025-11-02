
import { BaseLayout } from './BaseLayout.js';

export class TreeLayout extends BaseLayout {
  calculateLayout() {
    const vertices = Array.from(this.engine.vertices.values());
    if (vertices.length === 0) return;

    
    this.prepareVertices(true);

    
    const root = this.findRootVertex();
    const levels = this.assignLevels(root.id);
    
    this.positionTree(root.id, levels, this.engine.options.width / 2, 100, 150, 100);
    this.validateLayout();
  }

  findRootVertex() {
    let minDegree = Infinity;
    let rootVertex = null;
    
    for (const [id, neighbors] of this.engine.adjacencyList) {
      if (neighbors.size < minDegree) {
        minDegree = neighbors.size;
        rootVertex = this.engine.vertices.get(id);
      }
    }
    
    return rootVertex || Array.from(this.engine.vertices.values())[0];
  }

  
  assignLevels(startId) {
    const levels = new Map();
    const queue = [{ id: startId, level: 0 }];
    levels.set(startId, 0);

    while (queue.length > 0) {
      const { id, level } = queue.shift();
      const neighbors = this.engine.adjacencyList.get(id) || new Set();
      
      for (const neighbor of neighbors) {
        if (!levels.has(neighbor)) {
          levels.set(neighbor, level + 1);
          queue.push({ id: neighbor, level: level + 1 });
        }
      }
    }
    
    return levels;
  }

  positionTree(vertexId, levels, x, y, xSpacing, ySpacing) {
    const vertex = this.engine.vertices.get(vertexId);
    vertex.x = x;
    vertex.y = y;
    vertex.data.fixed = true;

    const children = Array.from(this.engine.adjacencyList.get(vertexId) || new Set())
      .filter(childId => levels.get(childId) === levels.get(vertexId) + 1);

    if (children.length === 0) return;

    const totalWidth = children.length * xSpacing;
    const startX = x - totalWidth / 2 + xSpacing / 2;

    children.forEach((childId, index) => {
      const childX = startX + index * xSpacing;
      this.positionTree(childId, levels, childX, y + ySpacing, xSpacing / 1.5, ySpacing);
    });
  }
}