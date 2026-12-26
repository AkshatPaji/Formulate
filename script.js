const sliders = [
    ["sides-slider", "sides-value"],
    ["distance-slider", "distance-value"],
    ["rotation-slider", "rotation-value"],
    ["radius-slider", "radius-value"],
    ["width-slider", "width-value"],
    ["fill-opacity-slider", "fill-opacity-value"]
]

for (const [sliderId, valueId] of sliders) {
    const slider = document.getElementById(sliderId);
    const valueLabel = document.getElementById(valueId);
    
    valueLabel.textContent = slider.value;

    slider.addEventListener("input", () => {
        valueLabel.textContent = slider.value;
        drawPolygon();
        updateShapeInfo();
        updateArea();
        updatePerimeter();
    });
}

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

document.getElementById("stroke-color").addEventListener("input", drawPolygon);
document.getElementById("fill-color").addEventListener("input", drawPolygon);


function drawPolygon() {
    const sides = Number(document.getElementById("sides-slider").value);
    const distance = Number(document.getElementById("distance-slider").value);
    const rotation = Number(document.getElementById("rotation-slider").value);

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    ctx.beginPath();
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < sides; i++) {
        const angle = (Math.PI * 2 / sides) * i + (rotation * Math.PI / 180);
        const x = centerX + distance * Math.cos(angle);
        const y = centerY + distance * Math.sin(angle);

        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }

    ctx.closePath();

    ctx.strokeStyle = document.getElementById("stroke-color").value;
    
    ctx.lineWidth = Number(document.getElementById("width-slider").value);

    const fillOpacity = Number(document.getElementById("fill-opacity-slider").value);
    ctx.fillStyle = document.getElementById("fill-color").value;

    ctx.globalAlpha = fillOpacity;

    ctx.fill()
    ctx.globalAlpha = 1.0; 

    ctx.stroke();

    
}

resizeCanvas();

window.addEventListener("resize", () => {
    resizeCanvas();
    drawPolygon();
});

drawPolygon();

function updateShapeInfo() {
    const sides = Number(document.getElementById("sides-slider").value);

    const shapeNames = {
        3: "Triangle",
        4: "Square",
        5: "Pentagon",
        6: "Hexagon",
        7: "Heptagon",
        8: "Octagon",
        9: "Nonagon",
        10: "Decagon",
        11: "Hendecagon",
        12: "Dodecagon"
    };

    const shapeName = shapeNames[sides] || `${sides}-gon`;

    document.getElementById("shape-value").textContent = shapeName;
}

updateShapeInfo();

function updateArea() {
    const sides = Number(document.getElementById("sides-slider").value);
    const radius = Number(document.getElementById("distance-slider").value);

    const area = (sides / 2) * radius ** 2 * Math.sin((2 * Math.PI) / sides);

    document.getElementById("area-value").textContent = area.toFixed(2) + " units²";
}

updateArea();

function updatePerimeter() {
    const sides = Number(document.getElementById("sides-slider").value);
    const radius = Number(document.getElementById("distance-slider").value);

    const perimeter = 2 * sides * radius * Math.sin(Math.PI / sides);

    document.getElementById("perimeter-value").textContent = perimeter.toFixed(2) + " units";
}

updatePerimeter();