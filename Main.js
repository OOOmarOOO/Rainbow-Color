document.body.style.height = "100vh";
document.body.style.margin = "0";
document.body.style.background = "linear-gradient(270deg, red, orange, yellow, green, blue, indigo, violet)";
document.body.style.backgroundSize = "400% 400%";
document.body.style.animation = "gradientMove 10s ease infinite";
let style = document.createElement("style");
style.textContent = `
@keyframes gradientMove {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
}
`;



let div = document.createElement("div")
div.style.textAlign = "center";
div.style.fontFamily = "'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande', 'Lucida Sans', Arial, sans-serif";

let h1 = document.createElement("h1")
let text = document.createTextNode("Welcome To Java Script World")

let br = document.createElement("br")

let h1_1 = document.createElement("h1")
let text_1 = document.createTextNode("Come And Join Us In Java Script")

let img = document.createElement("img")
img.src='Js.png'
img.style.borderRadius = "10px";


div.appendChild(h1)
h1.appendChild(text)
div.appendChild(br)
div.appendChild(h1_1)
div.appendChild(img)
h1_1.appendChild(text_1)
document.head.appendChild(style);
document.body.appendChild(div)
