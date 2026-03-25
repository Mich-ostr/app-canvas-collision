{
    const canvas = document.getElementById("canvasB");
    let ctx = canvas.getContext("2d");

    canvas.height = window.innerHeight / 2;
    canvas.width = window.innerWidth / 2;

    canvas.style.background = "#020617";

    const RED_DURATION = 500;

    class Circle {
        constructor(x, y, radius, text, speed) {
            this.posX = x;
            this.posY = y;
            this.radius = radius;
            this.color = "#22c55e";
            this.text = text;
            this.speed = speed;

            this.dx = (Math.random() - 0.1) * this.speed;
            this.dy = (Math.random() - 0.1) * this.speed;

            this.redUntil = 0;
        }

        draw(ctx) {
            ctx.beginPath();
            ctx.strokeStyle = this.color;
            ctx.lineWidth = 2;
            ctx.arc(this.posX, this.posY, this.radius, 0, Math.PI * 2);
            ctx.stroke();

            ctx.fillStyle = this.color;
            ctx.font = "14px Inter";
            ctx.textAlign = "center";
            ctx.fillText(this.text, this.posX, this.posY);
        }

        move() {
            if (this.posX + this.radius > canvas.width || this.posX - this.radius < 0) this.dx *= -1;
            if (this.posY + this.radius > canvas.height || this.posY - this.radius < 0) this.dy *= -1;

            this.posX += this.dx;
            this.posY += this.dy;
        }
    }

    function detectarColision(c1, c2) {
        let dx = c1.posX - c2.posX;
        let dy = c1.posY - c2.posY;
        let dist = Math.sqrt(dx * dx + dy * dy);
        return dist < (c1.radius + c2.radius);
    }

    let circles = [];
    for (let i = 0; i < 5; i++) {
        let r = Math.random() * 30 + 20;
        let x = Math.random() * (canvas.width - r * 2) + r;
        let y = Math.random() * (canvas.height - r * 2) + r;
        let s = Math.random() * 4 + 1;

        circles.push(new Circle(x, y, r, i + 1, s));
    }

    function animate() {
        requestAnimationFrame(animate);
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        let now = performance.now();

        circles.forEach(c => c.color = now < c.redUntil ? "#ef4444" : "#22c55e");
        circles.forEach(c => c.move());

        for (let i = 0; i < circles.length; i++) {
            for (let j = i + 1; j < circles.length; j++) {
                if (detectarColision(circles[i], circles[j])) {
                    circles[i].redUntil = now + RED_DURATION;
                    circles[j].redUntil = now + RED_DURATION;
                }
            }
        }

        circles.forEach(c => c.draw(ctx));
    }

    animate();
}