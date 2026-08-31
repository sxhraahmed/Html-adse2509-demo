const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");
 
// Set canvas dimensions
canvas.width = 400;
canvas.height = 200;
 
// Draw a circle
const centerX = canvas.width / 2;
const centerY = canvas.height / 2;
const radius = 70;
 
ctx.beginPath();
ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI, false);
ctx.fillStyle = "#008000"; // Green color
ctx.fill();
ctx.lineWidth = 5;
ctx.strokeStyle = "#003300"; // Dark green border
ctx.stroke();