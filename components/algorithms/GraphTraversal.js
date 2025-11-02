
export class GraphTraversal {
  constructor(graphEngine) {
    this.engine = graphEngine;
  }

  bfs(startVertex, callback) {
    const visited = new Set();
    const queue = [startVertex];
    visited.add(startVertex);

    while (queue.length > 0) {
      const current = queue.shift();
      callback(current);

      const neighbors = this.engine.adjacencyList.get(current) || new Set();
      for (const neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }
  }

  dfs(startVertex, callback) {
    const visited = new Set();
    this.dfsRecursive(startVertex, visited, callback);
  }

  dfsRecursive(vertex, visited, callback) {
    visited.add(vertex);
    callback(vertex);

    const neighbors = this.engine.adjacencyList.get(vertex) || new Set();
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        this.dfsRecursive(neighbor, visited, callback);
      }
    }
  }

  getConnectedComponents() {
    const visited = new Set();
    const components = [];

    for (const vertexId of this.engine.vertices.keys()) {
      if (!visited.has(vertexId)) {
        const component = [];
        this.dfsRecursive(vertexId, visited, (vertex) => {
          component.push(vertex);
        });
        components.push(component);
      }
    }

    return components;
  }
}