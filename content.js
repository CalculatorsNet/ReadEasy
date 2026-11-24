let site = location.hostname;
let page = document.querySelector("html");

let dys = false;
let adhd = false;
let low = false;
let simp = false;
let tts = false;

// get page
function getStuff(){
    let stuff = document.querySelector("body");
    return  stuff.innerText ? stuff : "";
}

// dyslexia
function dysOn(){
    let s = document.createElement("style");
    s.id = "readeasy-dys";
    // add styles here in the format of like
    // s.innerHTML =
    // open dyslexic font and like letter spacing word spacing that type of stuff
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
    c.style.pointerEvents =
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

// low vision
function lowOn(){
    let s = document.createElement("style");
    s.id = "readeasy-low";
    // add styles here in the format of like
    // s.innerHTML =
    // increase contrast between background and text color
    page.appendChild(s);
}
// function lowOff(){
//     if (document.getElementById("readeasy-low") != null){
//         document.getElementById("readeasy-low").remove();
//     }
// }

// adhd
// a dark box on top and a dark box on the bottom, gap follows mousee
function adhdOn(){
    let a = document.createElement("div");
    a.id = "readeasy-top";
    /*
    a.style.position =
    a.style.top =
    a.style.left =
    a.style.width =
    a.style.height =
    a.style.background =
    a.style.pointerEvents =
    a.style.zIndex =
    */
   page.appendChild(a);
   let b = document.createElement("div");
   b.id = "readeasy-bottom";
   /*
    b.id =
    b.style.position =
    b.style.top =
    b.style.left =
    b.style.width =
    b.style.height =
    b.style.background =
    b.style.pointerEvents =
    b.style.zIndex =
    */
   page.appendChild(b);
   document.addEventListener("mousemove", mouse);
}

let webText = getStuff();
//send message about the text on the website
chrome.runtime.sendMessage({type: "body_text", text: webText})

chrome.local.storage.get({})
