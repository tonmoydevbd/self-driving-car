"use strict";
import Car from "./car.js";

const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
canvas.width = 300;

const car = new Car(canvas.width / 2, canvas.height * 2, 30, 50);

function animate() {
  requestAnimationFrame(animate);
  canvas.height = window.innerHeight;
  car.update(ctx);
}
animate();
