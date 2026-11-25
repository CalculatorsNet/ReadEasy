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
        document.getElementById("readeasy-dys").remove();
    }
    if (document.getElementById("readeasy-dys") != null){
        document.getElementById("readeasy-dys").remove();
    }
}

let scaleFactor = 1;
// low vision
function lowOn() {
  let visionElement = document.getElementById("generated_lowVision");
  //Only add the vision scaling feature if it has not already been implemented
  if (!visionElement) {
    visionElement = document.createElement('style');
    visionElement.id = "generated_lowVision";
    (document.head || document.documentElement).appendChild(visionElement);
  }
  //Could be wrong because it does not multiply
  visionElement.textContent = ` html { zoom: ${scaleFactor}; }`;
}

function lowOff(){
    if (document.getElementById("generated_lowVision") != null){
        document.getElementById("generated_lowVision").remove();
    }
}

// adhd
let adhdGapHeight = 90;
let adhdLastY = null;
let adhdOpacity = .55;
function renderAdhdMask(clientY) {
  let topBox = document.getElementById("readeasy-top");
  let bottomBox = document.getElementById("readeasy-bottom");
  if (!topBox || !bottomBox) return;

  let y = typeof clientY === "number" ? clientY : (adhdLastY ?? window.innerHeight / 2);
  adhdLastY = y;

  let gapTop = Math.max(0, y - adhdGapHeight / 2);
  let gapBottom = Math.min(window.innerHeight, y + adhdGapHeight/2);

  topBox.style.position = "fixed";
  topBox.style.top = "0px";
  topBox.style.left = "0px";
  topBox.style.width = "100vw";
  topBox.style.height =  `${gapTop}px`;
  topBox.style.background =`rgba(0,0,0,${adhdOpacity})`;
  topBox.style.pointerEvents = "none";
  topBox.style.zIndex = "2147483646";

  bottomBox.style.position = "fixed";
  bottomBox.style.top = `${gapBottom}px`;
  bottomBox.style.left = "0px";
  bottomBox.style.width = "100vw";
  bottomBox.style.height = `${Math.max(0, window.innerHeight - gapBottom)}px`;
  bottomBox.style.background = `rgba(0,0,0,${adhdOpacity})`;
  bottomBox.style.pointerEvents = "none";
  bottomBox.style.zIndex = "2147483646";
}

// a dark box on top and a dark box on the bottom, gap follows mousee
function adhdOn(){
    let container = document.body || document.documentElement;
    if (!container) return;

    let topBox = document.getElementById("readeasy-top");
    if (!topBox) {
      topBox = document.createElement("div");
      topBox.id = "readeasy-top";
      container.appendChild(topBox);
    }

    let bottomBox = document.getElementById("readeasy-bottom");
    if (!bottomBox) {
      bottomBox = document.createElement ("div");
      bottomBox.id = "readeasy-bottom";
      container.appendChild(bottomBox);
    }

    renderAdhdMask(adhdLastY ?? window.innerHeight/2);
    document.removeEventListener("mousemove", mouse);
    document.addEventListener("mousemove", mouse);
}

function mouse(e) {
  renderAdhdMask(e.clientY);
}

function adhdOff() {
  document.removeEventListener("mousemove", mouse);
  let topBox = document.getElementById("readeasy-top");
  let bottomBox = document.getElementById("readeasy-bottom");
  if (topBox) topBox.remove();
  if (bottomBox) bottomBox.remove();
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

//function that basically syncs all changes when the new info is changed
function syncChanges() {
  //Receive the actual requests after being sent it in the popup
  chrome.storage.local.get(["activatedFeatures", "permanentFeatures", "lowVisionMultiplier"], (value) => {
    //Load the active and permanent features
    let active = value.activatedFeatures || [];
    let permanent = value.permanentFeatures || [];
    scaleFactor = Number(value.lowVisionMultiplier) || 1;

    //Set all of them off and then let them activate the ones that are correct
    dysOff();
    lowOff();
    //Need to check what they are and run the functions accordingly
    active.forEach((feature) => {
      applyFeature(feature);
    });

    permanent.forEach((feature) => {
      applyFeature(feature);
    });
  });
}

//Initial call
syncChanges();

//Update everything when there is a change in activity on the popup
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "local") {
    syncChanges();
  }
})
