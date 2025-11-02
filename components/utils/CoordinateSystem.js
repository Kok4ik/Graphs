
export class CoordinateSystem {
  constructor(offset = { x: 0, y: 0 }, scale = 1) {
    this.offset = offset;
    this.scale = scale;
  }

  screenToWorld(x, y) {
    return {
      x: (x - this.offset.x) / this.scale,
      y: (y - this.offset.y) / this.scale
    };
  }

  worldToScreen(x, y) {
    return {
      x: x * this.scale + this.offset.x,
      y: y * this.scale + this.offset.y
    };
  }

  zoom(factor, pivotX, pivotY) {
    const worldPosBefore = this.screenToWorld(pivotX, pivotY);
    
    this.scale *= factor;
    this.scale = Math.max(0.1, Math.min(5, this.scale));
    
    const worldPosAfter = this.screenToWorld(pivotX, pivotY);
    
    this.offset.x += (worldPosAfter.x - worldPosBefore.x) * this.scale;
    this.offset.y += (worldPosAfter.y - worldPosBefore.y) * this.scale;
  }

  reset() {
    this.offset = { x: 0, y: 0 };
    this.scale = 1;
  }
}