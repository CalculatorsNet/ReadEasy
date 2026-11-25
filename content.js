let site = location.hostname;
let page = document.querySelector("html");

let dys = false;
let adhd = false;
let low = false;
let simp = false;
let tts = false;

// get page
function getStuff(){
    let stuff = document.body.innerText;
    return  stuff;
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

let scaleFactor = 1;
// low vision
function lowOn() {
  //CHANGE THIS TO GREATER THAN 1 AFTER LOWOFF IS MADE (does not turn off right now);

  //Check if the  if the lowvision is currently activated
  if (document.getElementById("generated_lowVision")) return;
  const newSizing = document.createElement('style');
  newSizing.id = "generated_lowVision";
  newSizing.textContent = ` * { font-size: ${scaleFactor}rem !important; }`;
  (document.head || document.documentElement).appendChild(newSizing);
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

//apply the change based on the call and button pressed in popup
function applyFeature(feature) {
  if (feature === "dyslexia") {
    dysOn();
  } else if (feature === "adhd") {
    adhdOn();
  } else if (feature === "lowVision") {
    lowOn();
  }
}
//Receive the actual requests after being sent it in the popup
chrome.storage.local.get(["activatedFeatures", "permanentFeatures"], (features) => {
  //Load the active and permanent features
  let active = features.activatedFeatures || [];
  let permanent = features.permanentFeatures || [];

  //Need to check what they are and run the functions accordingly
  active.forEach((feature) => {
    applyFeature(feature);
  });

  permanent.forEach((feature) => {
    applyFeature(feature);
  });
});

//retrieve the correct vision multiplier
chrome.storage.local.get(["lowVisionMultiplier"], (value) => {
  //Have to conver tot number because it is text before in teh slider
   scaleFactor = Number(value.lowVisionMultiplier) || 1;
})
