const canvas = document.getElementById('myCanvas');
const dpr = window.devicePixelRatio || 1;
const rect = canvas.getBoundingClientRect();
canvas.width = rect.width * dpr;
canvas.height = rect.height * dpr;
const ctx = canvas.getContext('2d');

let mouse = {
   x: undefined,
   y: undefined,
}
let maxRadius = 100;
let minRadius = 30;

window.addEventListener('mousemove', function(event) {
  mouse.x = (event.clientX - rect.left) * (canvas.width / rect.width);
  mouse.y = ( event.clientY - rect.top) * (canvas.height / rect.height);
})

function Circle(x, y, dx, dy, radius, type) {
  this.x = x;
  this.y = y;
  this.dx = dx;
  this.dy = dy;
  this.radius = radius;
  this.type = type;

  this.draw = function() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);

     let grad;
    if (this.type === 1) {
      grad = ctx.createRadialGradient(this.x, this.y, 5, this.x, this.y, this.radius);
      grad.addColorStop(0, "#00FFFF");
      grad.addColorStop(1, "#4B0082");
    } else if (this.type === 2) {
      grad = ctx.createRadialGradient(this.x, this.y, 5, this.x, this.y, this.radius);
      grad.addColorStop(0, "#ff9999");
      grad.addColorStop(1, "#392147");
    }

    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = this.type === 1 ? "#4B0082" : "#392147";
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  this.update = function() {
    if (this.x + this.radius > canvas.width /dpr ||
        this.x - this.radius < 0) {
        this.dx = - this.dx;
  }
  if (this.y + this.radius > canvas.height / dpr ||
      this.y - this.radius < 0) {
      this.dy = - this.dy;
  }
    this.x += this.dx;
    this.y += this.dy;

    if (
  mouse.x - this.x < 50 && mouse.x - this.x > -50 &&
  mouse.y - this.y < 50 && mouse.y - this.y > -50
) {
  if (this.radius < maxRadius) {
    this.radius += 1;
  }
} else {
  if (this.radius > minRadius) {
    this.radius -= 1;
  }
}

    this.draw();
  }

}
let circleArray = [];

for (let i = 0; i < 100; i++) {
  let radius = 30;
  let x = Math.random() * (canvas.width / dpr - radius * 2) + radius;
  let dx = (Math.random() - 0.5) * 8;
  let y = Math.random() * (canvas.height / dpr  * 2) + radius;
  let dy = (Math.random() - 0.5) * 8;
  let type = i % 2 === 0 ? 1 : 2;
  circleArray.push(new Circle(x, y, dx,dy,radius, type));
}




function animate() {
  requestAnimationFrame(animate);
  ctx.clearRect(0,0,canvas.width, canvas.height);


  for( let i = 0; i < circleArray.length; i++) {
    circleArray[i].update();
  }

}

animate();