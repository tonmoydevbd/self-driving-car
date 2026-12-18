export default class Control {
  constructor() {
    this.up = false;
    this.down = false;
    this.left = false;
    this.right = false;
    this.stop = false;

    this.#addKeyBoardListener();
  }

  #addKeyBoardListener() {
    document.addEventListener("keydown", (e) => {
      console.log(e.key);

      switch (e.key) {
        case "5":
          this.up = true;
          break;
        case "2":
          this.down = true;
          break;
        case "1":
          this.left = true;
          break;
        case "3":
          this.right = true;
          break;
        case "0":
          this.stop = true;
          break;
      }
    });
    document.addEventListener("keyup", (e) => {
      switch (e.key) {
        case "5":
          this.up = false;
          break;
        case "2":
          this.down = false;
          break;
        case "1":
          this.left = false;
          break;
        case "3":
          this.right = false;
          break;
        case "0":
          this.stop = false;
          break;
      }
    });
  }
}
