var canvas = document.getElementById('canvas');
var context = canvas.getContext('2d');

canvas.width=200;
canvas.height=200;
 canvas.style.border = "1px solid";

 var gradient=context.createLinearGradient(0,0,170,0);
 gradient.addColorStop(0,"red");
 gradient.addColorStop(1,"blue");
 context.fillStyle=gradient;
 context.fillRect(0,0, 200, 200);