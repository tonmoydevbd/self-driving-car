import Road from "./road.js";
import Car from "./car.js";

export const canvas = document.querySelector("canvas");
canvas.width = 300;

const ctx = canvas.getContext("2d");
const road = new Road(canvas.width / 2, canvas.width * 0.9);
const car = new Car(canvas.width / 2, canvas.height * 3, 30, 50);

function animate() {
  canvas.height = window.innerHeight;
  ctx.save();
  ctx.translate(0, canvas.height * 0.7);

  road.update(ctx);
  car.update(ctx);
  ctx.restore();

  requestAnimationFrame(animate);
}
animate();
