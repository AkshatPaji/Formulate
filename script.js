const sliders = [
    ["sides-slider", "sides-value"],
    ["distance-slider", "distance-value"],
    ["angle-slider", "angle-value"],
    ["radius-slider", "radius-value"],
    ["width-slider", "width-value"],
    ["fill-opacity-slider", "fill-opacity-value"]
]

for (const [sliderId, valueId] of sliders) {
    const slider = document.getElementById(sliderId);
    const valueLabel = document.getElementById(valueId);

    slider.addEventListener("input", () => {
        valueLabel.textContent = slider.value;
    });
}