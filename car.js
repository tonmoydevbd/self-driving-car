import Control from "./control.js";
import { canvas } from "./app.js";

export default class Car {
  constructor(x, y, width, height) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.speed = 0;
    this.maxSpeed = 4;
    this.accelarate = 0.2;
    this.friction = 0.03;
    this.breakPower = this.friction * 8;
    this.angle = 0;

    this.control = new Control();
  }

  update(ctx) {
    this.#move();

    this.draw(ctx);
  }

  #move() {
    if (this.control.up) {
      this.speed += this.accelarate;
    }
    if (this.control.down) {
      this.speed -= this.accelarate;
    }
    const flip = this.speed > 0 ? 1 : -1;
    if (this.speed !== 0) {
      if (this.control.left) {
        this.angle -= 0.03 * flip;
      }
      if (this.control.right) {
        this.angle += 0.03 * flip;
      }
    }
    if (this.speed > this.maxSpeed) {
      this.speed = this.maxSpeed;
    }
    if (this.speed < -this.maxSpeed / 2) {
      this.speed = -this.maxSpeed / 2;
    }
    if (this.speed > 0) {
      this.speed -= this.friction;
    }
    if (this.speed < 0) {
      this.speed += this.friction;
    }
    if (Math.abs(this.speed) < this.friction) {
      this.speed = 0;
    }
    if (this.control.stop) {
      if (this.speed > 0) {
        this.speed -= this.breakPower;
        if (this.speed <= 0) {
          this.speed = 0;
        }
      } else if (this.speed < 0) {
        this.speed += this.breakPower;
        if (this.speed >= 0) {
          this.speed = 0;
        }
      }
    }

    this.y -= Math.cos(this.angle) * this.speed;
    this.x += Math.sin(this.angle) * this.speed;
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);
    ctx.fillRect(-this.width / 2, -this.height / 2, this.width, this.height);
    ctx.restore();
  }
}
