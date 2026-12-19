import Road from "./road.js";
import Car from "./car.js";

const canvas = document.querySelector("canvas");
canvas.width = 300;
const ctx = canvas.getContext("2d");

const road = new Road(canvas.width / 2, canvas.width * 0.95, 4);
const car = new Car(road.getLaneCenter(1), 100, 30, 50);

function animate() {
  canvas.height = window.innerHeight;
  car.update();

  ctx.save();
  ctx.translate(0, -car.y + canvas.height * 0.7);
  road.draw(ctx);
  car.draw(ctx);
  ctx.restore();
  requestAnimationFrame(animate);
}
animate();
