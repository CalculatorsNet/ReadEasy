let site = location.hostname;
let page = document.querySelector("html");

let dys = false;
let adhd = false;
let low = false;
let simp = false;
let tts = false;

// get page
function getStuff(){
    let stuff = [];
    stuff.push(document.querySelector("body"));
    return stuff;
}

// dyslexia
function dysOn(){
    let s = document.createElement("style");
    s.id = "readeasy-dys";
    // add styles here in the format of like
    // s.innerHTML = 
    page.appendChild(s);
    let c = document.createElement("div");
    // add styles for c here
    /*
    c.id =
    c.style.position =
    c.style.top =
    c.style.left =
    c.style.width = 
    c.style.height =
    c.style.background =
    c.style.zIndex =
    */
   page.appendChild(c);
}
function dysOff(){
    if (document.getElementById("readeasy-dys") != null){
        document.getElementById("readyeasy-dys").remove();
    }
    if (document.getElementById("readeasy-dys") != null){
        document.getElementById("readeasy-dys").remove();
    }
}