function calculate() {
    let engine = parseInt(document.getElementById("engine").value);
    let suspension = parseInt(document.getElementById("suspension").value);
    let type = parseInt(document.getElementById("type").value);

    let total = engine + suspension + type;

    document.getElementById("total").innerText = "Total Price: $" + total;

    document.getElementById("summary").innerText = 
        "You created a custom snowmobile build";
}

function changeColor() {
    let color = document.getElementById("color").value;
    let img = document.getElementById("sledImage");

    if (!img) return

    if (color === "red") {
        img.style.filter = "hue-rotate(0deg)";
    } else if (color === "yellow") {
        img.style.filter = "hue-rotate(180deg)";  
    } else {
        img.style.filter = "none";
    }
}


