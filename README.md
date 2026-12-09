# Ex07 Smiley Drawing using HTML5 Canvas
## Date:9-12-2026
## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM

1. HTML CODE – index.html

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>NEON CANVAS | Smiley Drawing</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <div class="container">
        <header>
            <h1>NEON CANVAS</h1>
            <p>CREATE YOUR OWN DIGITAL SMILEY</p>
        </header>

        <main>
            <div class="canvas-container">
                <canvas id="smileyCanvas" width="600" height="400"></canvas>
            </div>

            <div class="controls">
                <button onclick="drawSmiley()">DRAW SMILEY</button>
                <button onclick="changeExpression()">CHANGE EXPRESSION</button>
                <button onclick="clearCanvas()">CLEAR CANVAS</button>
                <button onclick="downloadImage()">DOWNLOAD PNG</button>
            </div>

            <p class="footer">POWERED BY HTML5 CANVAS & JAVASCRIPT</p>
        </main>
    </div>

    <script src="script.js"></script>
</body>
</html>

2. CSS CODE – style.css

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    min-height: 100vh;
    background: #080817;
    color: white;
    font-family: Arial, sans-serif;
    display: flex;
    justify-content: center;
    align-items: center;
}

.container {
    width: 90%;
    max-width: 850px;
    text-align: center;
    padding: 30px;
}

header h1 {
    font-size: 42px;
    letter-spacing: 6px;
    color: #00eaff;
    text-shadow: 0 0 10px #00eaff, 0 0 25px #0077ff;
}

header p {
    margin-top: 12px;
    margin-bottom: 30px;
    color: #b9b9d6;
    letter-spacing: 3px;
    font-size: 13px;
}

.canvas-container {
    padding: 15px;
    background: #111126;
    border: 2px solid #00eaff;
    border-radius: 15px;
    box-shadow: 0 0 15px #00eaff, 0 0 30px #6a00ff;
}

canvas {
    display: block;
    width: 100%;
    height: auto;
    background: #080817;
    border-radius: 8px;
}

.controls {
    margin-top: 25px;
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 12px;
}

button {
    padding: 13px 18px;
    border: 1px solid #00eaff;
    border-radius: 8px;
    background: transparent;
    color: #00eaff;
    font-weight: bold;
    cursor: pointer;
    transition: 0.3s;
}

button:hover {
    background: #00eaff;
    color: #080817;
    box-shadow: 0 0 15px #00eaff;
}

.footer {
    margin-top: 30px;
    color: #8585aa;
    font-size: 12px;
    letter-spacing: 2px;
}

3. JAVASCRIPT CODE – script.js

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

    // Draw face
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

    // Draw eyes
    ctx.fillStyle = "#ff00ff";
    ctx.shadowColor = "#ff00ff";
    ctx.shadowBlur = 20;

    if (expression === 2) {
        // Sunglasses
        ctx.fillRect(230, 160, 50, 25);
        ctx.fillRect(320, 160, 50, 25);
    } else {
        // Normal eyes
        ctx.beginPath();
        ctx.arc(260, 170, 10, 0, Math.PI * 2);
        ctx.arc(340, 170, 10, 0, Math.PI * 2);
        ctx.fill();
    }

    // Draw smile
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

// Change smiley expression
function changeExpression() {
    expression = (expression + 1) % 3;
    drawSmiley();
}

// Clear canvas
function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

// Download smiley as PNG
function downloadImage() {
    const link = document.createElement("a");
    link.download = "neon-smiley.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
}

// Display smiley when page loads
drawSmiley();



## OUTPUT

<img width="1920" height="1080" alt="Screenshot (363)" src="https://github.com/user-attachments/assets/a85a1d3f-45ed-41ad-8da1-a24181c86903" />
<img width="1920" height="1080" alt="Screenshot (364)" src="https://github.com/user-attachments/assets/d9e2591d-f644-4182-8a2b-63e55e42cefc" />
<img width="1920" height="1080" alt="Screenshot (365)" src="https://github.com/user-attachments/assets/47f74d87-266d-4d22-b561-877e459f1be6" />






## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.
