
import { 
  ForceDirectedLayout, 
  CircleLayout, 
  TreeLayout, 
  GridLayout,
  LAYOUT_TYPES 
} from './layouts/index.js';
import { PathFinder, GraphTraversal } from './algorithms/index.js';
import { VertexRenderer, EdgeRenderer } from './renderers/index.js';
import { EventSystem, CoordinateSystem, GeometryUtils } from './utils/index.js';

export class GraphEngine {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    
    this.options = {
      width: 1000,
      height: 700,
      vertexRadius: 25,
      vertexColor: '#3498db',
      textColor: '#ffffff',
      edgeColor: '#2c3e50',
      edgeWidth: 2,
      directed: false,
      vertexType: 'text',
      backgroundColor: '#f8f9fa',
      layout: LAYOUT_TYPES.FORCE,
      ...options
    };

    
    this.vertices = new Map();
    this.edges = [];
    this.adjacencyList = new Map();
    
    
    this.coordinateSystem = new CoordinateSystem();
    this.eventSystem = new EventSystem();
    this.layouts = this.createLayouts();
    this.algorithms = this.createAlgorithms();
    this.renderers = this.createRenderers();
    
    
    this.selectedVertex = null;
    this.selectedEdge = null;
    this.draggingVertex = null;
    this.edgeStartVertex = null;
    this.isDragging = false;
    this.dragStart = { x: 0, y: 0 };
    this.editMode = 'select';
    this.path = null;

    this.setupEventListeners();
  }

  createLayouts() {
    return {
      [LAYOUT_TYPES.FORCE]: new ForceDirectedLayout(this),
      [LAYOUT_TYPES.CIRCLE]: new CircleLayout(this),
      [LAYOUT_TYPES.TREE]: new TreeLayout(this),
      [LAYOUT_TYPES.GRID]: new GridLayout(this)
    };
  }

  createAlgorithms() {
    return {
      pathFinder: new PathFinder(this),
      traversal: new GraphTraversal(this)
    };
  }

  createRenderers() {
    return {
      vertex: new VertexRenderer(this.ctx, this.options),
      edge: new EdgeRenderer(this.ctx, this.options)
    };
  }

  
  addVertex(id, data = {}) {
    if (this.vertices.has(id)) {
      throw new Error(`Vertex with id ${id} already exists`);
    }

    const vertex = {
      id,
      x: this.options.width / 2,
      y: this.options.height / 2,
      data: {
        label: data.label || id,
        image: data.image || null,
        fixed: data.fixed || false,
        ...data
      }
    };

    this.vertices.set(id, vertex);
    this.adjacencyList.set(id, new Set());
    
    this.getCurrentLayout().calculateLayout();
    this.render();
    this.eventSystem.emit('vertexAdded', vertex);
    
    return vertex;
  }

  addEdge(source, target, weight = 1, directed = null, data = {}) {
    if (!this.vertices.has(source) || !this.vertices.has(target)) {
      throw new Error('Source or target vertex does not exist');
    }

    const isDirected = directed !== null ? directed : this.options.directed;
    const edge = { 
      source, 
      target, 
      weight, 
      directed: isDirected,
      data 
    };

    this.edges.push(edge);
    
    this.adjacencyList.get(source).add(target);
    if (!isDirected) {
      this.adjacencyList.get(target).add(source);
    }

    this.getCurrentLayout().calculateLayout();
    this.render();
    this.eventSystem.emit('edgeAdded', edge);
    
    return edge;
  }

  
  updateVertexLabel(vertexId, newLabel) {
    const vertex = this.vertices.get(vertexId);
    if (vertex) {
      vertex.data.label = newLabel;
      this.render();
      this.eventSystem.emit('vertexUpdated', vertex);
    }
  }

  updateEdgeWeight(source, target, newWeight) {
    const edge = this.edges.find(e => 
      e.source === source && e.target === target
    );
    if (edge) {
      edge.weight = newWeight;
      this.render();
      this.eventSystem.emit('edgeUpdated', edge);
    }
  }

  toggleEdgeDirection(source, target) {
    const edge = this.edges.find(e => 
      e.source === source && e.target === target
    );

    if (edge) {
      edge.directed = !edge.directed;
      
      if (edge.directed) {
        this.adjacencyList.get(edge.target)?.delete(edge.source);
      } else {
        this.adjacencyList.get(edge.target)?.add(edge.source);
      }
      
      this.render();
      this.eventSystem.emit('edgeUpdated', edge);
    }
  }

  
  findPath(startVertex, endVertex) {
    const result = this.algorithms.pathFinder.findPath(startVertex, endVertex);
    this.path = result.path;
    this.render();
    this.eventSystem.emit('pathFound', result);
    return result;
  }

  bfs(startVertex, callback) {
    this.algorithms.traversal.bfs(startVertex, callback);
  }

  dfs(startVertex, callback) {
    this.algorithms.traversal.dfs(startVertex, callback);
  }

  
  setLayout(layoutType) {
    if (this.layouts[layoutType]) {
      this.options.layout = layoutType;
      this.getCurrentLayout().calculateLayout();
      this.render();
      this.eventSystem.emit('layoutChanged', layoutType);
    }
  }

  getCurrentLayout() {
    return this.layouts[this.options.layout] || this.layouts[LAYOUT_TYPES.FORCE];
  }

  
  render() {
    this.ctx.clearRect(0, 0, this.options.width, this.options.height);
    this.ctx.save();
    this.ctx.translate(this.coordinateSystem.offset.x, this.coordinateSystem.offset.y);
    this.ctx.scale(this.coordinateSystem.scale, this.coordinateSystem.scale);
    
    this.renderers.edge.render(this.edges, this.vertices, this.selectedEdge, this.path);
    this.renderers.vertex.render(this.vertices, this.selectedVertex);
    
    this.ctx.restore();
  }

  
  

  
}