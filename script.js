const canvas = document.getElementById("smileyCanvas");
const ctx = canvas.getContext("2d");

let expression = 0;

function drawSmiley() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Background grid
    ctx.strokeStyle = "#202044";
    ctx.lineWidth = 1;

    for (let x = 0; x <= 600; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, 400);
        ctx.stroke();
    }

    for (let y = 0; y <= 400; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(600, y);
        ctx.stroke();
    }

    // Face
    ctx.save();
    ctx.beginPath();
    ctx.arc(300, 200, 110, 0, Math.PI * 2);

    ctx.fillStyle = "#151538";
    ctx.fill();

    ctx.strokeStyle = "#00eaff";
    ctx.lineWidth = 6;
    ctx.shadowColor = "#00eaff";
    ctx.shadowBlur = 25;
    ctx.stroke();

    ctx.shadowBlur = 0;

    // Eyes
    ctx.fillStyle = "#ff00ff";
    ctx.shadowColor = "#ff00ff";
    ctx.shadowBlur = 20;

    if (expression === 2) {
        ctx.fillRect(230, 160, 50, 25);
        ctx.fillRect(320, 160, 50, 25);
    } else {
        ctx.beginPath();
        ctx.arc(260, 170, 10, 0, Math.PI * 2);
        ctx.arc(340, 170, 10, 0, Math.PI * 2);
        ctx.fill();
    }

    // Smile
    ctx.beginPath();
    ctx.strokeStyle = "#00ff99";
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    ctx.shadowColor = "#00ff99";
    ctx.shadowBlur = 20;

    if (expression === 1) {
        ctx.arc(300, 220, 50, Math.PI, 0);
    } else {
        ctx.arc(300, 185, 60, 0.2, Math.PI - 0.2);
    }

    ctx.stroke();
    ctx.restore();
}

function changeExpression() {
    expression = (expression + 1) % 3;
    drawSmiley();
}

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function downloadImage() {
    const link = document.createElement("a");
    link.download = "neon-smiley.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
}

drawSmiley();
