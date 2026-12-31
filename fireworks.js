
/* ==================================
   FIREWORKS ANIMATION
================================== */

const canvas =
    document.getElementById("fireworks");

const ctx =
    canvas.getContext("2d");

let fireworks = [];


/* CANVAS SIZE */

function resizeCanvas() {

    const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
    );

    canvas.width =
        window.innerWidth * dpr;

    canvas.height =
        window.innerHeight * dpr;

    canvas.style.width =
        window.innerWidth + "px";

    canvas.style.height =
        window.innerHeight + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


/* FIREWORK CLASS */

class Firework {

    constructor(x, y) {

        this.particles = [];

        const colors = [
            "#ff1744",
            "#ff4569",
            "#ffffff",
            "#ff8a9d",
            "#a90027",
            "#ffb6c1"
        ];

        for (let i = 0; i < 75; i++) {

            const angle =
                Math.random() * Math.PI * 2;

            const speed =
                Math.random() * 5 + 1;

            this.particles.push({

                x: x,
                y: y,

                vx: Math.cos(angle) * speed,

                vy: Math.sin(angle) * speed,

                alpha: 1,

                color:
                    colors[
                        Math.floor(
                            Math.random() * colors.length
                        )
                    ]

            });

        }

    }


    update() {

        this.particles.forEach(p => {

            p.x += p.vx;

            p.y += p.vy;

            p.vy += 0.035;

            p.alpha -= 0.012;

        });

        this.particles =
            this.particles.filter(
                p => p.alpha > 0
            );

    }


    draw() {

        this.particles.forEach(p => {

            ctx.globalAlpha = p.alpha;

            ctx.fillStyle = p.color;

            ctx.beginPath();

            ctx.arc(
                p.x,
                p.y,
                2,
                0,
                Math.PI * 2
            );

            ctx.fill();

        });

        ctx.globalAlpha = 1;

    }

}


/* CREATE FIREWORK */

function createFirework(x, y) {

    if (fireworks.length > 12) {
        fireworks.shift();
    }

    fireworks.push(
        new Firework(x, y)
    );

}


/* LAUNCH MULTIPLE FIREWORKS */

function launchFireworks() {

    createFirework(
        window.innerWidth * .3,
        window.innerHeight * .3
    );

    setTimeout(() => {

        createFirework(
            window.innerWidth * .7,
            window.innerHeight * .25
        );

    }, 400);

    setTimeout(() => {

        createFirework(
            window.innerWidth * .5,
            window.innerHeight * .2
        );

    }, 800);

    setTimeout(() => {

        createFirework(
            window.innerWidth * .8,
            window.innerHeight * .4
        );

    }, 1200);

}


/* ANIMATION LOOP */

function animateFireworks() {

    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    fireworks.forEach(firework => {

        firework.update();

        firework.draw();

    });

    fireworks =
        fireworks.filter(
            f => f.particles.length > 0
        );

    requestAnimationFrame(animateFireworks);

}

animateFireworks();


/* AUTOMATIC FIREWORKS */

setInterval(() => {

    if (
        document.visibilityState === "visible"
    ) {

        createFirework(
            Math.random() * window.innerWidth,
            Math.random() * window.innerHeight * .45
        );

    }

}, 2500);
