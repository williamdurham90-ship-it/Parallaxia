export class Player {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.speed = 200;
    this.dir = { x: 0, y: 0 };

    window.addEventListener('keydown', e => {
      if (e.key === 'w') this.dir.y = -1;
      if (e.key === 's') this.dir.y = 1;
      if (e.key === 'a') this.dir.x = -1;
      if (e.key === 'd') this.dir.x = 1;
    });

    window.addEventListener('keyup', e => {
      if (['w','s'].includes(e.key)) this.dir.y = 0;
      if (['a','d'].includes(e.key)) this.dir.x = 0;
    });
  }

  update(dt) {
    this.x += this.dir.x * this.speed * dt;
    this.y += this.dir.y * this.speed * dt;
  }

  render(ctx) {
    ctx.fillStyle = '#0f0';
    ctx.fillRect(this.x - 10, this.y - 10, 20, 20);
  }
}
