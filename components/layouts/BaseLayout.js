

/**
 * Базовый класс для всех алгоритмов расстановки вершин
 * Наследуйте от этого класса чтобы создать свой layout алгоритм
 */
export class BaseLayout {
  /**
   * @param {GraphEngine} graphEngine - экземпляр движка графа
   */
  constructor(graphEngine) {
    if (new.target === BaseLayout) {
      throw new Error('BaseLayout is an abstract class and cannot be instantiated directly');
    }
    
    this.engine = graphEngine;
    this.iteration = 0;
    this.maxIterations = 100;
    this.temperature = 1.0;
    this.coolingFactor = 0.95;
  }

  /**
   * Основной метод, который должен быть реализован в дочерних классах
   * Выполняет расстановку вершин графа
   * @abstract
   */
  calculateLayout() {
    throw new Error('Method calculateLayout() must be implemented in derived class');
  }

  /**
   * Подготавливает вершины для layout алгоритма
   * Сбрасывает фиксированные позиции если нужно
   * @param {boolean} resetFixed - сбрасывать ли фиксированные позиции
   */
  prepareVertices(resetFixed = false) {
    const vertices = Array.from(this.engine.vertices.values());
    
    vertices.forEach(vertex => {
      
      if (!vertex.data.fixed || resetFixed) {
        
        vertex.x = Math.random() * this.engine.options.width;
        vertex.y = Math.random() * this.engine.options.height;
        
        if (resetFixed) {
          vertex.data.fixed = false;
        }
      }
    });
  }

  /**
   * Ограничивает позицию вершины в пределах canvas
   * @param {Vertex} vertex - вершина
   * @param {number} margin - отступ от краев
   */
  constrainToCanvas(vertex, margin = 50) {
    vertex.x = Math.max(margin, Math.min(this.engine.options.width - margin, vertex.x));
    vertex.y = Math.max(margin, Math.min(this.engine.options.height - margin, vertex.y));
  }

  /**
   * Вычисляет центр масс графа
   * @returns {{x: number, y: number}}
   */
  getCenterOfMass() {
    const vertices = Array.from(this.engine.vertices.values());
    if (vertices.length === 0) return { x: 0, y: 0 };

    const sumX = vertices.reduce((sum, v) => sum + v.x, 0);
    const sumY = vertices.reduce((sum, v) => sum + v.y, 0);

    return {
      x: sumX / vertices.length,
      y: sumY / vertices.length
    };
  }

  /**
   * Центрирует граф на canvas
   */
  centerGraph() {
    const vertices = Array.from(this.engine.vertices.values());
    if (vertices.length === 0) return;

    const center = this.getCenterOfMass();
    const targetCenter = {
      x: this.engine.options.width / 2,
      y: this.engine.options.height / 2
    };

    const offsetX = targetCenter.x - center.x;
    const offsetY = targetCenter.y - center.y;

    vertices.forEach(vertex => {
      if (!vertex.data.fixed) {
        vertex.x += offsetX;
        vertex.y += offsetY;
        this.constrainToCanvas(vertex);
      }
    });
  }

  /**
   * Масштабирует граф чтобы он занимал разумную область
   * @param {number} padding - отступ от краев
   */
  fitToCanvas(padding = 100) {
    const vertices = Array.from(this.engine.vertices.values());
    if (vertices.length < 2) return;

    
    let minX = Infinity, maxX = -Infinity;
    let minY = Infinity, maxY = -Infinity;

    vertices.forEach(vertex => {
      minX = Math.min(minX, vertex.x);
      maxX = Math.max(maxX, vertex.x);
      minY = Math.min(minY, vertex.y);
      maxY = Math.max(maxY, vertex.y);
    });

    const width = maxX - minX;
    const height = maxY - minY;
    
    if (width === 0 || height === 0) return;

    
    const targetWidth = this.engine.options.width - padding * 2;
    const targetHeight = this.engine.options.height - padding * 2;
    
    const scaleX = targetWidth / width;
    const scaleY = targetHeight / height;
    const scale = Math.min(scaleX, scaleY, 1.5); 

    
    vertices.forEach(vertex => {
      if (!vertex.data.fixed) {
        
        const centerX = (minX + maxX) / 2;
        const centerY = (minY + maxY) / 2;
        
        vertex.x = centerX + (vertex.x - centerX) * scale;
        vertex.y = centerY + (vertex.y - centerY) * scale;
        
        
        const currentCenter = this.getCenterOfMass();
        const offsetX = this.engine.options.width / 2 - currentCenter.x;
        const offsetY = this.engine.options.height / 2 - currentCenter.y;
        
        vertex.x += offsetX;
        vertex.y += offsetY;
        
        this.constrainToCanvas(vertex, padding);
      }
    });
  }

  /**
   * Оптимизированное расстояние между вершинами
   * @returns {number}
   */
  getOptimalDistance() {
    const vertexCount = this.engine.vertices.size;
    const area = this.engine.options.width * this.engine.options.height;
    return Math.sqrt(area / vertexCount) * 0.8;
  }

  /**
   * Вычисляет энергию системы (для force-directed алгоритмов)
   * @returns {number}
   */
  calculateEnergy() {
    
    return 0;
  }

  /**
   * Охлаждение системы (для итеративных алгоритмов)
   */
  cool() {
    this.temperature *= this.coolingFactor;
    this.iteration++;
  }

  /**
   * Проверяет, завершен ли алгоритм
   * @returns {boolean}
   */
  isFinished() {
    return this.iteration >= this.maxIterations || this.temperature < 0.01;
  }

  /**
   * Сбрасывает состояние алгоритма
   */
  reset() {
    this.iteration = 0;
    this.temperature = 1.0;
  }

  /**
   * Валидация результата layout
   * @returns {boolean}
   */
  validateLayout() {
    const vertices = Array.from(this.engine.vertices.values());
    
    
    for (const vertex of vertices) {
      if (vertex.x < 0 || vertex.x > this.engine.options.width ||
          vertex.y < 0 || vertex.y > this.engine.options.height) {
        return false;
      }
    }
    
    
    for (const vertex of vertices) {
      if (isNaN(vertex.x) || isNaN(vertex.y)) {
        return false;
      }
    }
    
    return true;
  }
}