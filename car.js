import Control from "./control.js";

export default class Car {
  constructor(x, y, width, length) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.length = length;
    this.speed = 0;
    this.friction = 0.05;
    this.maxSpeed = 3;
    this.control = new Control();
  }

  draw(ctx) {
    ctx.fillRect(
      this.x - this.width / 2,
      this.y - this.length / 2,
      this.width,
      this.length,
    );
  }

  update(ctx) {
    if (this.control.up) {
      this.speed += 1;
    }
    if (this.control.down) {
      this.speed -= 1;
    }
    if (this.speed > this.maxSpeed) {
      this.speed = this.maxSpeed;
    }
    if (this.speed < -this.maxSpeed / 2) {
      this.speed = -this.maxSpeed / 2;
    }
    if (this.speed > 0) {
      this.speed -= this.friction;
    } else if (this.speed < 0) {
      this.speed += this.friction;
    }
    if (Math.abs(this.speed) < this.friction) {
      this.speed = 0;
    }

    this.y -= this.speed;

    this.draw(ctx);
  }
}
