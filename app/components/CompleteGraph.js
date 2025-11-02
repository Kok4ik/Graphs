
'use client';

import { useRef, useEffect, useState } from 'react';


class SimpleGraph {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    
    this.options = {
      width: 800,
      height: 500,
      vertexRadius: 20,
      vertexColor: '#4caf50',
      textColor: '#ffffff',
      edgeColor: '#2e7d32',
      pathColor: '#ff5722',
      edgeWidth: 3,
      pathWidth: 5,
      directed: false,
      ...options
    };

    this.vertices = new Map();
    this.edges = [];
    this.path = [];
  }

  
  arrangeCircle() {
    const vertices = Array.from(this.vertices.values());
    if (vertices.length === 0) return;

    const centerX = this.options.width / 2;
    const centerY = this.options.height / 2;
    const radius = Math.min(centerX, centerY) * 0.7;
    
    vertices.forEach((vertex, index) => {
      const angle = (2 * Math.PI * index) / vertices.length;
      vertex.x = centerX + radius * Math.cos(angle);
      vertex.y = centerY + radius * Math.sin(angle);
    });
    this.render();
  }

  
  arrangeGrid() {
    const vertices = Array.from(this.vertices.values());
    if (vertices.length === 0) return;

    const cols = Math.ceil(Math.sqrt(vertices.length));
    
    const cellWidth = this.options.width / (cols + 1);
    const cellHeight = this.options.height / (cols + 1);
    
    vertices.forEach((vertex, index) => {
      const row = Math.floor(index / cols);
      const col = index % cols;
      vertex.x = (col + 1) * cellWidth;
      vertex.y = (row + 1) * cellHeight;
    });
    this.render();
  }

  
  arrangeTree() {
    const vertices = Array.from(this.vertices.values());
    if (vertices.length === 0) return;

    const root = this.findRoot();
    const levels = this.buildTreeLevels(root.id);
    this.positionTree(root.id, levels, this.options.width / 2, 80, 200, 80);
    this.render();
  }

  findRoot() {
    const inDegree = new Map();
    this.vertices.forEach((vertex, id) => {
      inDegree.set(id, 0);
    });
    
    this.edges.forEach(edge => {
      inDegree.set(edge.target, (inDegree.get(edge.target) || 0) + 1);
    });
    
    let minDegree = Infinity;
    let rootVertex = null;
    
    inDegree.forEach((degree, vertexId) => {
      if (degree < minDegree) {
        minDegree = degree;
        rootVertex = this.vertices.get(vertexId);
      }
    });
    
    return rootVertex || Array.from(this.vertices.values())[0];
  }

  buildTreeLevels(rootId) {
    const levels = new Map();
    const queue = [{ id: rootId, level: 0 }];
    levels.set(rootId, 0);

    while (queue.length > 0) {
      const { id, level } = queue.shift();
      
      const children = this.edges
        .filter(edge => edge.source === id)
        .map(edge => edge.target)
        .filter(childId => !levels.has(childId));
      
      for (const childId of children) {
        levels.set(childId, level + 1);
        queue.push({ id: childId, level: level + 1 });
      }
    }
    
    return levels;
  }

  positionTree(vertexId, levels, x, y, xSpacing, ySpacing) {
    const vertex = this.vertices.get(vertexId);
    vertex.x = x;
    vertex.y = y;

    const children = this.edges
      .filter(edge => edge.source === vertexId)
      .map(edge => edge.target)
      .filter(childId => levels.get(childId) === levels.get(vertexId) + 1);

    if (children.length === 0) return;

    const totalWidth = children.length * xSpacing;
    const startX = x - totalWidth / 2 + xSpacing / 2;

    children.forEach((childId, index) => {
      const childX = startX + index * xSpacing;
      this.positionTree(childId, levels, childX, y + ySpacing, xSpacing * 0.7, ySpacing);
    });
  }

  
  arrangeForce() {
    const vertices = Array.from(this.vertices.values());
    if (vertices.length === 0) return;

    vertices.forEach(vertex => {
      vertex.x = Math.random() * (this.options.width - 100) + 50;
      vertex.y = Math.random() * (this.options.height - 100) + 50;
    });

    for (let iter = 0; iter < 100; iter++) {
      this.forceDirectedIteration(vertices);
    }
    this.render();
  }

  forceDirectedIteration(vertices) {
    const k = Math.sqrt(this.options.width * this.options.height / vertices.length);
    const repulsionForce = k * k;
    const attractionForce = k;

    for (let i = 0; i < vertices.length; i++) {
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
      
      const neighbors = new Set();
      this.edges.forEach(edge => {
        if (edge.source === vertices[i].id) neighbors.add(edge.target);
        if (edge.target === vertices[i].id) neighbors.add(edge.source);
      });

      for (const neighborId of neighbors) {
        const neighbor = this.vertices.get(neighborId);
        if (!neighbor) continue;
        
        const dx = vertices[i].x - neighbor.x;
        const dy = vertices[i].y - neighbor.y;
        const distance = Math.sqrt(dx * dx + dy * dy) || 0.1;
        
        const force = (distance - k) / attractionForce;
        fx -= (dx / distance) * force;
        fy -= (dy / distance) * force;
      }
      
      vertices[i].x += fx * 0.05;
      vertices[i].y += fy * 0.05;
      
      vertices[i].x = Math.max(30, Math.min(this.options.width - 30, vertices[i].x));
      vertices[i].y = Math.max(30, Math.min(this.options.height - 30, vertices[i].y));
    }
  }

  
  findShortestPath(startId, endId, useWeights = true) {
    if (!this.vertices.has(startId) || !this.vertices.has(endId)) {
      return { path: [], distance: Infinity, message: 'Вершины не найдены' };
    }

    if (startId === endId) {
      return { path: [startId], distance: 0, message: 'Начальная и конечная вершины совпадают' };
    }

    if (useWeights) {
      return this.dijkstra(startId, endId);
    } else {
      return this.bfs(startId, endId);
    }
  }

  dijkstra(startId, endId) {
    const distances = new Map();
    const previous = new Map();
    const visited = new Set();
    const queue = [];
    
    this.vertices.forEach((vertex, id) => {
      distances.set(id, Infinity);
      previous.set(id, null);
    });
    
    distances.set(startId, 0);
    queue.push({ id: startId, distance: 0 });
    
    while (queue.length > 0) {
      queue.sort((a, b) => a.distance - b.distance);
      const current = queue.shift();
      
      if (visited.has(current.id)) continue;
      visited.add(current.id);
      
      if (current.id === endId) break;
      
      const neighbors = new Map();
      
      this.edges.forEach(edge => {
        if (this.options.directed) {
          if (edge.source === current.id) {
            neighbors.set(edge.target, edge);
          }
        } else {
          if (edge.source === current.id) {
            neighbors.set(edge.target, edge);
          } else if (edge.target === current.id) {
            neighbors.set(edge.source, edge);
          }
        }
      });
      
      for (const [neighborId, edge] of neighbors) {
        if (visited.has(neighborId)) continue;
        
        const newDistance = current.distance + edge.weight;
        if (newDistance < distances.get(neighborId)) {
          distances.set(neighborId, newDistance);
          previous.set(neighborId, current.id);
          queue.push({ id: neighborId, distance: newDistance });
        }
      }
    }
    
    const path = [];
    let current = endId;
    while (current !== null) {
      path.unshift(current);
      current = previous.get(current);
    }
    
    if (path.length === 1 && path[0] !== startId) {
      return { path: [], distance: Infinity, message: 'Путь не найден' };
    }
    
    const distance = distances.get(endId);
    this.path = path;
    this.render();
    
    return { 
      path, 
      distance,
      message: distance === Infinity ? 'Путь не найден' : `Путь найден, расстояние: ${distance}`
    };
  }

  bfs(startId, endId) {
    const visited = new Set();
    const queue = [{ id: startId, path: [startId], distance: 0 }];
    visited.add(startId);
    
    while (queue.length > 0) {
      const current = queue.shift();
      
      if (current.id === endId) {
        this.path = current.path;
        this.render();
        return { 
          path: current.path, 
          distance: current.distance,
          message: `Путь найден, количество рёбер: ${current.path.length - 1}`
        };
      }
      
      const neighbors = new Set();
      this.edges.forEach(edge => {
        if (this.options.directed) {
          if (edge.source === current.id) {
            neighbors.add(edge.target);
          }
        } else {
          if (edge.source === current.id) {
            neighbors.add(edge.target);
          } else if (edge.target === current.id) {
            neighbors.add(edge.source);
          }
        }
      });
      
      for (const neighborId of neighbors) {
        if (!visited.has(neighborId)) {
          visited.add(neighborId);
          queue.push({
            id: neighborId,
            path: [...current.path, neighborId],
            distance: current.distance + 1
          });
        }
      }
    }
    
    return { path: [], distance: Infinity, message: 'Путь не найден' };
  }

  
  toggleDirected() {
    this.options.directed = !this.options.directed;
    this.render();
    return this.options.directed;
  }

  addVertex(id, data = {}) {
    const vertex = {
      id,
      x: Math.random() * (this.options.width - 100) + 50,
      y: Math.random() * (this.options.height - 100) + 50,
      data: {
        label: data.label || id,
        ...data
      }
    };

    this.vertices.set(id, vertex);
    return vertex;
  }

  addEdge(source, target, weight = 1, directed = null) {
    const isDirected = directed !== null ? directed : this.options.directed;
    const edge = { source, target, weight, directed: isDirected };
    this.edges.push(edge);
    return edge;
  }

  clearPath() {
    this.path = [];
    this.render();
  }

  clear() {
    this.vertices.clear();
    this.edges = [];
    this.path = [];
    this.render();
  }

  loadData(data) {
    this.vertices.clear();
    this.edges = [];
    this.path = [];
    
    data.vertices.forEach(vertex => {
      this.addVertex(vertex.id, vertex.data);
    });
    
    data.edges.forEach(edge => {
      this.addEdge(edge.source, edge.target, edge.weight, edge.directed);
    });
    
    this.arrangeCircle();
  }

  render() {
    this.ctx.clearRect(0, 0, this.options.width, this.options.height);
    this.ctx.fillStyle = '#f9f9f9';
    this.ctx.fillRect(0, 0, this.options.width, this.options.height);
    
    
    this.ctx.strokeStyle = this.options.edgeColor;
    this.ctx.lineWidth = this.options.edgeWidth;
    this.ctx.font = '12px Arial';
    this.ctx.fillStyle = this.options.edgeColor;
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    
    for (const edge of this.edges) {
      const sourceVertex = this.vertices.get(edge.source);
      const targetVertex = this.vertices.get(edge.target);

      if (sourceVertex && targetVertex) {
        this.ctx.beginPath();
        this.ctx.moveTo(sourceVertex.x, sourceVertex.y);
        this.ctx.lineTo(targetVertex.x, targetVertex.y);
        this.ctx.stroke();

        if (edge.directed || this.options.directed) {
          this.drawArrow(sourceVertex, targetVertex);
        }

        if (edge.weight !== 1) {
          const midX = (sourceVertex.x + targetVertex.x) / 2;
          const midY = (sourceVertex.y + targetVertex.y) / 2;
          
          this.ctx.fillStyle = 'white';
          this.ctx.fillRect(midX - 10, midY - 8, 20, 16);
          
          this.ctx.fillStyle = this.options.edgeColor;
          this.ctx.fillText(edge.weight.toString(), midX, midY);
        }
      }
    }

    
    if (this.path.length > 1) {
      this.ctx.strokeStyle = this.options.pathColor;
      this.ctx.lineWidth = this.options.pathWidth;
      this.ctx.fillStyle = this.options.pathColor;
      
      for (let i = 0; i < this.path.length - 1; i++) {
        const sourceVertex = this.vertices.get(this.path[i]);
        const targetVertex = this.vertices.get(this.path[i + 1]);
        
        if (sourceVertex && targetVertex) {
          this.ctx.beginPath();
          this.ctx.moveTo(sourceVertex.x, sourceVertex.y);
          this.ctx.lineTo(targetVertex.x, targetVertex.y);
          this.ctx.stroke();
          
          this.drawArrow(sourceVertex, targetVertex, true);
        }
      }
    }

    
    for (const [id, vertex] of this.vertices) {
      const isInPath = this.path.includes(id);
      
      this.ctx.fillStyle = isInPath ? this.options.pathColor : this.options.vertexColor;
      this.ctx.beginPath();
      this.ctx.arc(vertex.x, vertex.y, this.options.vertexRadius, 0, 2 * Math.PI);
      this.ctx.fill();

      this.ctx.strokeStyle = isInPath ? '#d84315' : '#388e3c';
      this.ctx.lineWidth = 2;
      this.ctx.stroke();

      
      this.ctx.fillStyle = this.options.textColor;
      this.ctx.font = 'bold 14px Arial';
      this.ctx.fillText(vertex.data.label, vertex.x, vertex.y);
    }

    
    this.ctx.fillStyle = '#666';
    this.ctx.font = '12px Arial';
    this.ctx.textAlign = 'left';
    this.ctx.fillText(`Тип: ${this.options.directed ? 'Ориентированный' : 'Неориентированный'}`, 10, 20);
  }

  drawArrow(source, target, isPath = false) {
    const dx = target.x - source.x;
    const dy = target.y - source.y;
    const angle = Math.atan2(dy, dx);
    const headLength = isPath ? 15 : 12;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    const arrowDistance = distance - this.options.vertexRadius - 5;
    const arrowX = source.x + (arrowDistance / distance) * dx;
    const arrowY = source.y + (arrowDistance / distance) * dy;
    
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

  
  setTextColor(color) {
    this.options.textColor = color;
    this.render();
  }

  
  setVertexColor(color) {
    this.options.vertexColor = color;
    this.render();
  }
}

export default function CompleteGraph({ initialData, options = {} }) {
  const canvasRef = useRef(null);
  const graphRef = useRef(null);
  const [currentLayout, setCurrentLayout] = useState('circle');
  const [graphStats, setGraphStats] = useState({ vertices: 0, edges: 0 });
  const [pathResult, setPathResult] = useState(null);
  const [pathStart, setPathStart] = useState('');
  const [pathEnd, setPathEnd] = useState('');
  const [useWeights, setUseWeights] = useState(true);
  const [isDirected, setIsDirected] = useState(options.directed || false);
  const [textColor, setTextColor] = useState(options.textColor || '#ffffff');
  const [vertexColor, setVertexColor] = useState(options.vertexColor || '#4caf50');

  const initializeGraph = () => {
    if (!canvasRef.current) return;

    try {
      graphRef.current = new SimpleGraph(canvasRef.current, {
        ...options,
        directed: isDirected,
        textColor: textColor,
        vertexColor: vertexColor
      });

      if (initialData) {
        graphRef.current.loadData(initialData);
        setGraphStats({
          vertices: initialData.vertices.length,
          edges: initialData.edges.length
        });
      }

    } catch (error) {
      console.error('Error initializing graph:', error);
    }
  };

  useEffect(() => {
    initializeGraph();
  }, [initialData, isDirected, textColor, vertexColor]);

  const arrangeCircle = () => {
    if (graphRef.current?.arrangeCircle) {
      graphRef.current.arrangeCircle();
      setCurrentLayout('circle');
    }
  };

  const arrangeGrid = () => {
    if (graphRef.current?.arrangeGrid) {
      graphRef.current.arrangeGrid();
      setCurrentLayout('grid');
    }
  };

  const arrangeTree = () => {
    if (graphRef.current?.arrangeTree) {
      graphRef.current.arrangeTree();
      setCurrentLayout('tree');
    }
  };

  const arrangeForce = () => {
    if (graphRef.current?.arrangeForce) {
      graphRef.current.arrangeForce();
      setCurrentLayout('force');
    }
  };

  const refreshGraph = () => {
    if (graphRef.current && initialData) {
      graphRef.current.loadData(initialData);
      setPathResult(null);
    }
  };

  const toggleDirected = () => {
    if (graphRef.current) {
      const newDirected = graphRef.current.toggleDirected();
      setIsDirected(newDirected);
      setPathResult(null);
    }
  };

  
  const changeTextColor = (color) => {
    setTextColor(color);
    if (graphRef.current) {
      graphRef.current.setTextColor(color);
    }
  };

  const changeVertexColor = (color) => {
    setVertexColor(color);
    if (graphRef.current) {
      graphRef.current.setVertexColor(color);
    }
  };

  const findPath = () => {
    if (!graphRef.current || !pathStart || !pathEnd) return;
    
    const result = graphRef.current.findShortestPath(pathStart, pathEnd, useWeights);
    setPathResult(result);
  };

  const clearPath = () => {
    if (graphRef.current) {
      graphRef.current.clearPath();
      setPathResult(null);
    }
  };

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column',
      alignItems: 'center',
      gap: '1rem'
    }}>
      <div style={{ 
        display: 'flex', 
        gap: '0.5rem', 
        alignItems: 'center',
        flexWrap: 'wrap',
        justifyContent: 'center',
        padding: '0.5rem',
        background: '#f1f8e9',
        borderRadius: '10px',
        maxWidth: '100%'
      }}>
        <span style={{ fontWeight: 'bold', color: '#2e7d32', fontSize: '14px' }}>Расстановка:</span>
        
        <button onClick={arrangeCircle} style={getButtonStyle(currentLayout === 'circle')} title="Круговая расстановка">
          🔵 Круг
        </button>
        
        <button onClick={arrangeGrid} style={getButtonStyle(currentLayout === 'grid')} title="Сеточная расстановка">
          🔲 Сетка
        </button>
        
        <button onClick={arrangeTree} style={getButtonStyle(currentLayout === 'tree')} title="Древовидная расстановка">
          🌳 Дерево
        </button>
        
        <button onClick={arrangeForce} style={getButtonStyle(currentLayout === 'force')} title="Физическая модель">
          ⚡ Force
        </button>
        
        <button onClick={refreshGraph} style={{...getButtonStyle(false), backgroundColor: '#2196f3'}} title="Обновить граф">
          🔄
        </button>

        <button onClick={toggleDirected} style={{...getButtonStyle(false), backgroundColor: isDirected ? '#ff9800' : '#9c27b0'}} title="Переключить тип графа">
          {isDirected ? '↔️' : '↕️'} {isDirected ? 'Ориент.' : 'Неориент.'}
        </button>

        <div style={statsStyle}>
          📊 {graphStats.vertices} вершин, {graphStats.edges} рёбер
        </div>
      </div>

      <div style={colorPanelStyle}>
        <span style={{ fontWeight: 'bold', color: '#5d4037', fontSize: '14px' }}>Цвета:</span>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ fontSize: '12px' }}>Текст:</span>
          <div style={{ display: 'flex', gap: '0.25rem' }}>
            {['#ffffff', '#000000', '#2e7d32', '#1565c0', '#d32f2f', '#ff9800'].map(color => (
              <button
                key={color}
                onClick={() => changeTextColor(color)}
                style={{
                  width: '20px',
                  height: '20px',
                  backgroundColor: color,
                  border: textColor === color ? '2px solid #333' : '1px solid #ccc',
                  borderRadius: '3px',
                  cursor: 'pointer'
                }}
                title={getColorName(color)}
              />
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ fontSize: '12px' }}>Вершины:</span>
          <div style={{ display: 'flex', gap: '0.25rem' }}>
            {['#4caf50', '#2196f3', '#ff9800', '#9c27b0', '#f44336', '#607d8b'].map(color => (
              <button
                key={color}
                onClick={() => changeVertexColor(color)}
                style={{
                  width: '20px',
                  height: '20px',
                  backgroundColor: color,
                  border: vertexColor === color ? '2px solid #333' : '1px solid #ccc',
                  borderRadius: '3px',
                  cursor: 'pointer'
                }}
                title={getColorName(color)}
              />
            ))}
          </div>
        </div>
      </div>

      <div style={pathPanelStyle}>
        <span style={{ fontWeight: 'bold', color: '#e65100', fontSize: '14px' }}>Поиск пути:</span>
        
        <select value={pathStart} onChange={(e) => setPathStart(e.target.value)} style={selectStyle}>
          <option value="">От вершины</option>
          {initialData?.vertices.map(vertex => (
            <option key={`start-${vertex.id}`} value={vertex.id}>
              {vertex.data.label} ({vertex.id})
            </option>
          ))}
        </select>
        
        <select value={pathEnd} onChange={(e) => setPathEnd(e.target.value)} style={selectStyle}>
          <option value="">До вершины</option>
          {initialData?.vertices.map(vertex => (
            <option key={`end-${vertex.id}`} value={vertex.id}>
              {vertex.data.label} ({vertex.id})
            </option>
          ))}
        </select>
        
        <label style={checkboxStyle}>
          <input type="checkbox" checked={useWeights} onChange={(e) => setUseWeights(e.target.checked)} />
          Учитывать веса
        </label>
        
        <button onClick={findPath} disabled={!pathStart || !pathEnd} style={getPathButtonStyle(!!pathStart && !!pathEnd)}>
          🧭 Найти путь
        </button>
        
        <button onClick={clearPath} style={clearButtonStyle}>
          ❌ Очистить
        </button>
      </div>

      {pathResult && (
        <div style={getResultStyle(pathResult.distance === Infinity)}>
          {pathResult.distance === Infinity ? (
            <>❌ {pathResult.message}</>
          ) : (
            <>
              ✅ {pathResult.message}
              {pathResult.path.length > 0 && (
                <div style={{ marginTop: '0.25rem', fontSize: '12px' }}>
                  Путь: {pathResult.path.map(id => {
                    const vertex = initialData?.vertices.find(v => v.id === id);
                    return vertex ? vertex.data.label : id;
                  }).join(' → ')}
                </div>
              )}
            </>
          )}
        </div>
      )}
      
      <canvas ref={canvasRef} width={800} height={500} style={canvasStyle} />

      <div style={legendStyle}>
        <LegendItem color={vertexColor} text="Вершина" />
        <LegendItem color="#2e7d32" text="Ребро" type="line" />
        <LegendItem color="#ff5722" text="Путь" />
        <LegendItem color="white" text="Вес ребра" type="weight" />
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
          <div style={{ 
            width: '10px', 
            height: '10px', 
            backgroundColor: textColor, 
            borderRadius: '50%',
            border: '1px solid #ccc'
          }}></div>
          <span>Текст</span>
        </div>
      </div>
    </div>
  );
}


const getButtonStyle = (isActive) => ({
  padding: '6px 12px',
  backgroundColor: isActive ? '#2e7d32' : '#4caf50',
  color: 'white',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer',
  fontSize: '12px'
});

const statsStyle = {
  padding: '6px 10px',
  background: '#e8f5e8',
  borderRadius: '5px',
  fontSize: '12px',
  fontWeight: '500',
  color: '#2e7d32'
};

const colorPanelStyle = {
  display: 'flex',
  gap: '1rem',
  alignItems: 'center',
  flexWrap: 'wrap',
  justifyContent: 'center',
  padding: '0.5rem',
  background: '#fff8e1',
  borderRadius: '10px',
  maxWidth: '100%'
};

const pathPanelStyle = {
  display: 'flex',
  gap: '0.5rem',
  alignItems: 'center',
  flexWrap: 'wrap',
  justifyContent: 'center',
  padding: '0.5rem',
  background: '#fff3e0',
  borderRadius: '10px',
  maxWidth: '100%'
};

const selectStyle = {
  padding: '4px 8px',
  border: '2px solid #ff9800',
  borderRadius: '5px',
  fontSize: '12px'
};

const checkboxStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.25rem',
  fontSize: '12px'
};

const getPathButtonStyle = (isEnabled) => ({
  padding: '6px 12px',
  backgroundColor: isEnabled ? '#ff5722' : '#ccc',
  color: 'white',
  border: 'none',
  borderRadius: '5px',
  cursor: isEnabled ? 'pointer' : 'not-allowed',
  fontSize: '12px'
});

const clearButtonStyle = {
  padding: '6px 12px',
  backgroundColor: '#795548',
  color: 'white',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer',
  fontSize: '12px'
};

const getResultStyle = (isError) => ({
  padding: '0.5rem 1rem',
  background: isError ? '#ffebee' : '#e8f5e8',
  borderRadius: '5px',
  fontSize: '14px',
  color: isError ? '#c62828' : '#2e7d32',
  textAlign: 'center'
});

const canvasStyle = {
  border: '2px solid #c8e6c9',
  borderRadius: '10px',
  boxShadow: '0 4px 12px rgba(76, 175, 80, 0.15)',
  background: '#ffffff'
};

const legendStyle = {
  display: 'flex',
  gap: '1.5rem',
  fontSize: '12px',
  color: '#558b2f',
  marginTop: '0.5rem',
  flexWrap: 'wrap',
  justifyContent: 'center'
};

const LegendItem = ({ color, text, type = 'circle' }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
    {type === 'line' ? (
      <div style={{ width: '16px', height: '2px', backgroundColor: color }}></div>
    ) : type === 'weight' ? (
      <div style={{
        width: '18px',
        height: '14px',
        backgroundColor: color,
        border: '1px solid #2e7d32',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '8px'
      }}>5</div>
    ) : (
      <div style={{ width: '10px', height: '10px', backgroundColor: color, borderRadius: '50%' }}></div>
    )}
    <span>{text}</span>
  </div>
);

const getColorName = (color) => {
  const colorNames = {
    '#ffffff': 'Белый',
    '#000000': 'Чёрный',
    '#2e7d32': 'Зелёный',
    '#1565c0': 'Синий',
    '#d32f2f': 'Красный',
    '#ff9800': 'Оранжевый',
    '#4caf50': 'Зелёный',
    '#2196f3': 'Голубой',
    '#9c27b0': 'Фиолетовый',
    '#f44336': 'Красный',
    '#607d8b': 'Серый'
  };
  return colorNames[color] || color;
};