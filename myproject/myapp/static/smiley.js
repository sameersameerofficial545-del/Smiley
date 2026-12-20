var c = document.getElementById("MyCanvas");
var ctx = c.getContext("2d");

ctx.beginPath();
ctx.moveTo(430,100);
ctx.lineTo(430,140);
ctx.strokeStyle = "black";
ctx.lineWidth = 8;
ctx.stroke();

ctx.beginPath();
ctx.arc(430,90,15,0,2*Math.PI);
ctx.fillStyle = "red";
ctx.fill();
ctx.strokeStyle = "black";
ctx.stroke();


ctx.beginPath();
ctx.roundRect(300,140,260,220,30);
ctx.fillStyle = "silver";
ctx.fill();
ctx.strokeStyle = "black";
ctx.lineWidth = 5;
ctx.stroke();

ctx.beginPath();
ctx.arc(290,250,20,0,2*Math.PI);
ctx.fillStyle = "gray";
ctx.fill();
ctx.stroke();


ctx.beginPath();
ctx.arc(570,250,20,0,2*Math.PI);
ctx.fill();
ctx.stroke();


ctx.beginPath();
ctx.arc(370,220,25,0,2*Math.PI);
ctx.fillStyle = "cyan";
ctx.fill();
ctx.stroke();

ctx.beginPath();
ctx.arc(490,220,25,0,2*Math.PI);
ctx.fill();
ctx.stroke();


ctx.beginPath();
ctx.rect(370,285,120,40);
ctx.fillStyle = "black";
ctx.fill();
ctx.strokeStyle = "black";
ctx.stroke();

ctx.beginPath();
ctx.moveTo(410,285);
ctx.lineTo(410,325);
ctx.moveTo(450,285);
ctx.lineTo(450,325);
ctx.strokeStyle = "white";
ctx.stroke();
ctx.font = "24px Arial";
ctx.fillStyle = "black";
ctx.fillText("Sameer S (26014119)",330,420);