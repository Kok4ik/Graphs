
export class GeometryUtils {
  static isPointInCircle(px, py, cx, cy, radius) {
    const distance = Math.sqrt(Math.pow(px - cx, 2) + Math.pow(py - cy, 2));
    return distance <= radius;
  }

  static isPointOnLine(px, py, x1, y1, x2, y2, tolerance = 5) {
    const d1 = Math.sqrt(Math.pow(px - x1, 2) + Math.pow(py - y1, 2));
    const d2 = Math.sqrt(Math.pow(px - x2, 2) + Math.pow(py - y2, 2));
    const lineLength = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
    
    return Math.abs(d1 + d2 - lineLength) < tolerance;
  }

  static distance(x1, y1, x2, y2) {
    return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
  }
}