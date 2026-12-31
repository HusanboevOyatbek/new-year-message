
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    createParticles();
}

function createParticles() {
    particles = [];

    const count = Math.min(
        100,
        Math.floor(window.innerWidth / 10)
    );

    for (let i = 0; i < count; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2 + 0.5,
            speed: Math.random() * 0.5 + 0.15,
            opacity: Math.random() * 0.7 + 0.2
        });
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(particle => {

        particle.y -= particle.speed;

        if (particle.y < 0) {
            particle.y = canvas.height;
            particle.x = Math.random() * canvas.width;
        }

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = `rgba(222, 195, 145, ${particle.opacity})`;

        ctx.shadowBlur = 12;
        ctx.shadowColor = "#d9b878";

        ctx.fill();

    });

    ctx.shadowBlur = 0;

    requestAnimationFrame(animate);
}

resizeCanvas();
animate();

window.addEventListener("resize", resizeCanvas);


// Open message

const openBtn = document.getElementById("openBtn");
const letter = document.getElementById("letter");

openBtn.addEventListener("click", () => {

    letter.classList.add("show");

    openBtn.style.display = "none";

    document.getElementById("card").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});
