"use strict";

import Car from "./car.js";

const canvas = document.querySelector("canvas");
canvas.width = 400;
const ctx = canvas.getContext("2d");

const car = new Car(canvas.width / 2, canvas.height / 2, 30, 50);

function animate() {
  canvas.height = innerHeight;

  car.update(ctx);
  requestAnimationFrame(animate);
}
animate();
