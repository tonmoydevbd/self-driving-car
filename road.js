import { lerp } from "./utils.js";

export default class Road {
  constructor(x, width, laneCount = 3) {
    this.x = x;
    this.width = width;
    this.laneCount = laneCount;
    this.infinity = 1000000;
    this.top = this.infinity;
    this.bottom = -this.infinity;
    this.left = this.x - this.width / 2;
    this.right = this.x + this.width / 2;
  }

  update(ctx) {
    this.draw(ctx);
  }

  draw(ctx) {
    ctx.lineWidth = 5;
    ctx.strokeStyle = "white";

    for (let i = 1; i < this.laneCount; i++) {
      ctx.setLineDash([20, 20]);
      ctx.moveTo(lerp(this.left, this.right, i / this.laneCount), this.top);
      ctx.lineTo(lerp(this.left, this.right, i / this.laneCount), this.bottom);
      ctx.stroke();
    }
  }
}
