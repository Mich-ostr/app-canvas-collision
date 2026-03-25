{
    const canvas = document.getElementById("canvasA");
    let ctx = canvas.getContext("2d");

    canvas.height = window.innerHeight / 2;
    canvas.width = window.innerWidth / 2;

    canvas.style.background = "#020617";

    class Circle {
        constructor(x, y, radius, color, text, speed) {
            this.posX = x;
            this.posY = y;
            this.radius = radius;
            this.color = "#22c55e";
            this.text = text;
            this.speed = speed;
            this.dx = 1 * this.speed;
            this.dy = 1 * this.speed;
        }

        draw(context) {
            context.beginPath();
            context.strokeStyle = this.color;
            context.fillStyle = "#e5e7eb";
            context.textAlign = "center";
            context.textBaseline = "middle";
            context.font = "16px Inter";
            context.fillText(this.text, this.posX, this.posY);
            context.lineWidth = 2;
            context.arc(this.posX, this.posY, this.radius, 0, Math.PI * 2);
            context.stroke();
        }

        update(context) {
            this.draw(context);

            if (this.posX + this.radius > canvas.width || this.posX - this.radius < 0) this.dx *= -1;
            if (this.posY + this.radius > canvas.height || this.posY - this.radius < 0) this.dy *= -1;

            this.posX += this.dx;
            this.posY += this.dy;
        }
    }

    let c1 = new Circle(100, 100, 50, "blue", "1", 3);
    let c2 = new Circle(450, 150, 80, "blue", "2", 3);

    function animate() {
        requestAnimationFrame(animate);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        c1.update(ctx);
        c2.update(ctx);
    }

    animate();
}