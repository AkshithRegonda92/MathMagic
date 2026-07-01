const canvas = document.getElementById("bgCanvas");
const ctx = canvas.getContext("2d");

const circleCanvas = document.getElementById("fgCanvas");
const c = circleCanvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

circleCanvas.width = window.innerWidth;
circleCanvas.height = window.innerHeight;

const symbols = [
    "+", "-", "x", "÷", "=",
    "0", "1", "2", "3", "4",
    "5", "6", "7", "8", "9"
];

let particles;
let particleCount;

let sizeFactor = 0.03;
let baseSize;


function initParticles() {
    particles = [];
    particleCount = Math.min(Math.floor((window.innerHeight * window.innerWidth) / 6000) , 100);

    baseSize = Math.min(Math.max(Math.min(window.innerHeight,window.innerWidth) * sizeFactor , 15) , 40);

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            symbol: symbols[Math.floor(Math.random() * symbols.length)],
            size: baseSize * 0.5 + Math.random() * baseSize,
            speed: 0.5 + Math.random()
        });

        console.log(particles[i]);
    }
}

initParticles();

//circular hover effect 

let colorArray = [
    '#CCD5AE',
    '#E9EDC9',
    '#FEFAE0',
    // '#4411aa',
    '#FAEDCD',
    '#D4A373',
    '#D8AB80',
    '#DFBA96'
];

let circleArray = [];

window.addEventListener("mousemove", (event) => {

    circleArray.push({
        x: event.clientX,
        y: event.clientY,
        radius: 2,
        opacity: 1,
        color: colorArray[Math.floor(Math.random() * colorArray.length)]
    });

});

window.addEventListener("resize", function () {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    circleCanvas.width = window.innerWidth;
    circleCanvas.height = window.innerHeight;

    initParticles();
});

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
        ctx.font = p.size + "px Arial";
        ctx.fillStyle = "#808D8E";
        ctx.fillText(p.symbol, p.x, p.y);

        p.y += p.speed;

        if (p.y > canvas.height) {
            p.y = 0;
            p.x = Math.random() * canvas.width;
        }
    });

    requestAnimationFrame(animate);
}

animate();

function animate2() {
    c.clearRect(0, 0, circleCanvas.width, circleCanvas.height);

    for (let i = circleArray.length - 1; i >= 0; i--) {

        let circle = circleArray[i];

        c.beginPath();
        c.arc(circle.x, circle.y, circle.radius, 0, Math.PI * 2);

        c.fillStyle = circle.color;
        c.globalAlpha = circle.opacity;

        c.fill();

        c.globalAlpha = 1;

        circle.radius += 0.5;
        circle.opacity -= 0.02;

        if (circle.opacity <= 0) {
            circleArray.splice(i, 1);
        }
    }

    requestAnimationFrame(animate2);
}

animate2();
