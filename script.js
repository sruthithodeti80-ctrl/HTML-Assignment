document.querySelector("form").addEventListener("submit",function(e){e.preventDefault();alert("Form Submitted Successfully!");});
document.querySelector("form").addEventListener("reset",function(){alert("Form Reset Successfully!");});
document.querySelector("img").onclick=function(){alert("Image Clicked!");};
document.querySelector("details").addEventListener("toggle",function(){console.log("Details toggled");});