
export class PathFinder {
  constructor(graphEngine) {
    this.engine = graphEngine;
  }

  findPath(startVertex, endVertex) {
    const distances = new Map();
    const previous = new Map();
    const visited = new Set();
    const queue = [];
    
    
    for (const vertexId of this.engine.vertices.keys()) {
      distances.set(vertexId, Infinity);
      previous.set(vertexId, null);
    }
    distances.set(startVertex, 0);
    queue.push({ id: startVertex, distance: 0 });
    
    while (queue.length > 0) {
      queue.sort((a, b) => a.distance - b.distance);
      const current = queue.shift();
      
      if (visited.has(current.id)) continue;
      visited.add(current.id);
      
      if (current.id === endVertex) break;
      
      const neighbors = this.engine.adjacencyList.get(current.id) || new Set();
      for (const neighbor of neighbors) {
        if (visited.has(neighbor)) continue;
        
        const edge = this.findEdge(current.id, neighbor);
        
        if (edge) {
          const newDistance = current.distance + edge.weight;
          if (newDistance < distances.get(neighbor)) {
            distances.set(neighbor, newDistance);
            previous.set(neighbor, current.id);
            queue.push({ id: neighbor, distance: newDistance });
          }
        }
      }
    }
    
    
    const path = [];
    let current = endVertex;
    while (current !== null) {
      path.unshift(current);
      current = previous.get(current);
    }
    
    if (path.length === 1 && path[0] !== startVertex) {
      return { path: [], distance: Infinity };
    }
    
    return {
      path,
      distance: distances.get(endVertex)
    };
  }

  findEdge(source, target) {
    return this.engine.edges.find(edge => 
      (edge.source === source && edge.target === target) ||
      (!edge.directed && edge.source === target && edge.target === source)
    );
  }
}