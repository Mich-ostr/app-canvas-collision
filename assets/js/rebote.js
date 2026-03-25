{
    const canvas = document.getElementById("canvasC");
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

            this.dx = (Math.random() - 0.5) * speed;
            this.dy = (Math.random() - 0.5) * speed;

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
            if (this.posX + this.radius >= canvas.width || this.posX - this.radius <= 0) this.dx *= -1;
            if (this.posY + this.radius >= canvas.height || this.posY - this.radius <= 0) this.dy *= -1;

            this.posX += this.dx;
            this.posY += this.dy;
        }
    }

    function detectarColision(c1, c2) {
        let dx = c2.posX - c1.posX;
        let dy = c2.posY - c1.posY;
        let dist = Math.sqrt(dx * dx + dy * dy);

        return { colision: dist < (c1.radius + c2.radius), dx, dy, dist };
    }

    function resolverRebote(c1, c2, dx, dy, dist) {
        if (dist === 0) return;

        let nx = dx / dist;
        let ny = dy / dist;

        let overlap = (c1.radius + c2.radius) - dist;

        c1.posX -= nx * overlap / 2;
        c1.posY -= ny * overlap / 2;
        c2.posX += nx * overlap / 2;
        c2.posY += ny * overlap / 2;

        let kx = c1.dx - c2.dx;
        let ky = c1.dy - c2.dy;

        let p = (kx * nx + ky * ny);

        c1.dx -= p * nx;
        c1.dy -= p * ny;
        c2.dx += p * nx;
        c2.dy += p * ny;
    }

    let circles = [];

    for (let i = 0; i < 6; i++) {
        let r = Math.random() * 30 + 20;
        let x = Math.random() * (canvas.width - r * 2) + r;
        let y = Math.random() * (canvas.height - r * 2) + r;
        let s = Math.random() * 3 + 2;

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
                let { colision, dx, dy, dist } = detectarColision(circles[i], circles[j]);

                if (colision) {
                    resolverRebote(circles[i], circles[j], dx, dy, dist);

                    circles[i].redUntil = now + RED_DURATION;
                    circles[j].redUntil = now + RED_DURATION;
                }
            }
        }

        circles.forEach(c => c.draw(ctx));
    }

    animate();
}