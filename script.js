const sidesSlider = document.getElementById("sides-slider");
const sidesLabel = document.getElementById("sides-value");

const distanceSlider = document.getElementById("distance-slider");
const distanceLabel = document.getElementById("distance-value");

const angleSlider = document.getElementById("angle-slider");
const angleLabel = document.getElementById("angle-value");

const radiusSlider = document.getElementById("radius-slider");
const radiusLabel = document.getElementById("radius-value");

const widthSlider = document.getElementById("width-slider");
const widthLabel = document.getElementById("width-value");

const opacitySlider = document.getElementById("fill-opacity-slider");
const opacityLabel = document.getElementById("fill-opacity-value");

sidesSlider.addEventListener("input", function () {
    sidesLabel.textContent = sidesSlider.value;
});

distanceSlider.addEventListener("input", function () {
    distanceLabel.textContent = distanceSlider.value;
});

angleSlider.addEventListener("input", function () {
    angleLabel.textContent = angleSlider.value;
});

radiusSlider.addEventListener("input", function () {
    radiusLabel.textContent = radiusSlider.value;
});

widthSlider.addEventListener("input", function () {
    widthLabel.textContent = widthSlider.value;
});

opacitySlider.addEventListener("input", function () {
    opacityLabel.textContent = opacitySlider.value;
});
