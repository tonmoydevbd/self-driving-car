import { lerp } from "./utils.js";

export default class Road {
  constructor(x, width, laneCount = 3) {
    this.x = x;
    this.width = width;
    this.laneCount = laneCount;
    this.left = this.x - this.width / 2;
    this.right = this.x + this.width / 2;
    this.infinity = 1000000;
    this.top = this.infinity;
    this.bottom = -this.infinity;

    const topLeft = { x: this.left, y: this.top };
    const bottomLeft = { x: this.left, y: this.bottom };
    const topRight = { x: this.right, y: this.top };
    const bottomRight = { x: this.right, y: this.bottom };
    this.borders = [
      [topLeft, bottomLeft],
      [topRight, bottomRight],
    ];
  }

  draw(ctx) {
    ctx.lineWidth = 5;
    ctx.strokeStyle = "white";
    this.borders.forEach((el) => {
      ctx.beginPath();
      ctx.moveTo(el[0].x, el[0].y);
      ctx.lineTo(el[1].x, el[1].y);
      ctx.stroke();
    });
    ctx.setLineDash([20, 20]);
    for (let i = 1; i < this.laneCount; i++) {
      ctx.beginPath();
      ctx.moveTo(lerp(this.left, this.right, i / this.laneCount), this.top);
      ctx.lineTo(lerp(this.left, this.right, i / this.laneCount), this.bottom);
      ctx.stroke();
    }
  }
  getLaneCenter(laneIndex) {
    const laneWidth = this.width / this.laneCount;
    return (
      this.left +
      laneWidth / 2 +
      Math.min(laneIndex, this.laneCount - 1) * laneWidth
    );
  }
}
