export default class Road {
  constructor(x, width, laneCount = 3) {
    this.x = x;
    this.width = width;
    this.laneCount = laneCount;
    this.infinity = 1000000;
    this.top = this.infinity;
    this.bottom = -this.infinity;
    this.left = this.x - this.canvas.width / 2;
    this.right = this.x + this.canvas.width / 2;
  }

  draw(ctx) {
    ctx.lineWidth = 5;
    ctx.strokeColor = "white";

    for (let i = 0; i <= this.laneCount.length; i++) {
      ctx.moveTo(lerp(this.left, this.right, i / this.laneCount), this.top);
      ctx.lineTo(lerp(this.left, this.right, i / this.laneCount), this.bottom);
      ctx.stroke();
    }
  }
}
function lerp(A, B, t) {
  return A + (B - A) * t;
}
