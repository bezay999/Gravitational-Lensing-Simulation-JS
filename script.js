class LightRay {
    constructor(startPos, direction) {
        this.position = { x: startPos.x, y: startPos.y };
        let length = Math.hypot(direction.x, direction.y);
        this.velocity = { x: direction.x / length, y: direction.y / length };
    }

    update(blackHolePos, mass, dt) {
        let toBH = { x: blackHolePos.x - this.position.x, y: blackHolePos.y - this.position.y };
        let distance = Math.hypot(toBH.x, toBH.y);
        if (distance < 5) return;

        let forceDir = { x: toBH.x / distance, y: toBH.y / distance };
        let forceMagnitude = mass / (distance * distance);

        let acceleration = { x: forceDir.x * forceMagnitude, y: forceDir.y * forceMagnitude };

        this.velocity.x += acceleration.x * dt;
        this.velocity.y += acceleration.y * dt;

        let vLength = Math.hypot(this.velocity.x, this.velocity.y);
        this.velocity.x /= vLength;
        this.velocity.y /= vLength;

        this.position.x += this.velocity.x * dt * 200;
        this.position.y += this.velocity.y * dt * 200;
    }
}

let massInput = document.getElementById('massRange');
let svg = document.getElementById('canvas');
let blackHole = {x: 400, y: 200};
let pathElements = [];

function startSimulation() {
    pathElements.forEach(el => el.remove());
    pathElements = [];

    let ray = new LightRay({x: 50, y: 180}, {x: 1, y: 0});
    let path = [{x: ray.position.x, y: ray.position.y}];

    let steps = 300;
    let dt = 0.02;
    let step = 0;

    function animate() {
        if (step >= steps) return;

        ray.update(blackHole, parseFloat(massInput.value), dt);
        path.push({x: ray.position.x, y: ray.position.y});

        let line = document.createElementNS("http://www.w3.org/2000/svg","line");
        let prev = path[path.length - 2];
        line.setAttribute("x1", prev.x);
        line.setAttribute("y1", prev.y);
        line.setAttribute("x2", ray.position.x);
        line.setAttribute("y2", ray.position.y);
        line.setAttribute("stroke", "red");
        line.setAttribute("stroke-width", 2);
        svg.appendChild(line);
        pathElements.push(line);

        step++;
        requestAnimationFrame(animate);
    }

    animate();
}