# Ex07 Smiley Drawing using HTML5 Canvas
## Date:20/12/2026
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
```
smiley.html
<html>
<head>
    <title>SMILEY</title>
</head>
<body style="background-color: rgb(228, 218, 218);">
    <canvas id="MyCanvas" width="800" height="600" style="border: 10px;">
    </canvas>
    <script src="smiley.js"></script>
</body>
</html>

smiley.js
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

```



## OUTPUT

![alt text](image.png)

## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.
