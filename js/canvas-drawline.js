const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");
 
// Set canvas dimensions if needed, or rely on defaults/CSS
canvas.width = 400;
canvas.height = 200;
 
// Draw a line
ctx.beginPath();
ctx.moveTo(50, 50);   // Start point
ctx.lineTo(350, 150); // End point
ctx.lineWidth = 5;
ctx.strokeStyle = "#ff0000"; // Red color
ctx.stroke();