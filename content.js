let site = location.hostname;
let page = document.querySelector("html");

let dys = false;
let adhd = false;
let low = false;
let simp = false;
let tts = false;
let ttsActive = false;
let ttsRate = 1;

// get page
function getStuff(){
    let stuff = document.body.innerText;
    return  stuff;
}

/* could potentially integrate this into fonts.css in the future. currently all the code in there has been commented out for these 3 fonts.
    potential previous code that could work. had trouble with it:
    if (!document.getElementById("readeasy-fonts-css")) {
        const link = document.createElement("link");
        link.id = "readeasy-fonts-css";
        link.rel = "stylesheet";
        link.href = chrome.runtime.getURL("fonts.css");
        (document.head || document.documentElement).appendChild(link);
    } */


/* two tint colors:
dark mode site: #181a1f surface, #e6e8ec text, maybe slate tint
light mode site: #faf9f6 surface, #111111 text, maybe a cream tint
*/

// function to get the effective backgoround color
function getEffectiveBgColor() {
  const targets = [document.body, document.documentElement].filter(Boolean);
  for (const el of targets) {
    const bg = getComputedStyle(el).backgroundColor;
    if (bg && bg !== "transparent" && bg !== "rgba(0,0,0,0)") {
      return bg;
    }
  }
  return "rgb(255,255,255)";
}

// check if it is dark, convert it
function isDark (rgb) {
  if (!rgb) return false;
  const match = rgb.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
  if (!match) return false;
  const [r,g,b] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const luminance = .299 * r + .587 * g + .114 * b; // using Luma formula Rec. 601
  return luminance < 128; // half of 256
}

// dyslexia
function dysOn(){
    if (document.getElementById("readeasy-dys")) return; // guard check to avoid making a new element.

    // identify if website is mostly dark or mostly light
  const isDarkBoolean = isDark(getEffectiveBgColor());
  //svaki's logic but honestly it strains my eyes and I don't even have dyslexia
  // const bgColor = isDarkBoolean ? "#faf9f6" : "#181a1f";
  //   const textColor = isDarkBoolean ?  "#111111": "#e6e8ec";
  //   const tintColor = isDarkBoolean ? "rgba(15, 23, 42, .15)" : "rgba(250, 249, 246, .15)";

  //NEW APROACH is to just make light bacgkround websites turn into dark mode to relieve eye strain
  const applyDark = !isDarkBoolean;
  const bgColor = applyDark ? "#181a1f" : "";
    const textColor = applyDark ? "#e6e8ec" : "";
  const tintColor = "rgba(250, 249, 246, .08)";

    /* DYSLEXIC FONT: 'Open-Dyslexic'
    "https://fonts.cdnfonts.com/css/open-dyslexic"

    Backup #1: 'OpenDyslexic'
    "https://cdnjs.cloudflare.com/ajax/libs/fontsource-opendyslexic/5.3.0/index.css"

    Backup #2: 'OpenDyslexicRegular'
    "https://cdn.jsdelivr.net/npm/open-dyslexic@1.0.3/open-dyslexic-regular.css"
    */

    const s = document.createElement("style"); // creates new style element
    s.id = "readeasy-dys"; // assign id to it

//Only apply these changes if the current website has a really bright background
//
    s.textContent = `
      @import url("https://fonts.cdnfonts.com/css/open-dyslexic");
      @import url("https://cdnjs.cloudflare.com/ajax/libs/fontsource-opendyslexic/5.3.0/index.css");
      @import url("https://cdn.jsdelivr.net/npm/open-dyslexic@1.0.3/open-dyslexic-regular.css");

      body, body *:not(#readeasy-top):not(#readeasy-bottom):not(#readeasy-dys-tint) {

        font-family: "Open-Dyslexic", "OpenDyslexic", "OpenDyslexicRegular", sans-serif !important;
        letter-spacing: 0.08em !important;
        word-spacing: 0.2em !important;
        line-height: 1.75 !important;
       ${applyDark ? `color: ${textColor} !important;` : ""};
      }
      ${applyDark ? `
        html, body, main, article, section, header, footer, nav, aside,
        div[class*="container"], div[class*="wrapper"], div[class*="content"],
        div[class*="page"], div[class*="layout"], div[class*="body"], div[class*="mw-"] {
          background-color: ${bgColor} !important;
        }

        body {
          position: relative;
          z-index: 2147483645;
        }
      ` : ""}
    `;

    // make the browser apply the css either way
    (document.head || document.documentElement).appendChild(s);

    // // make the subtle tint layer to help with visual stress, commonly connected to dyslexia.
    // // also helps reduce eye strain and fatigue anyways, considering the element above is sharp black and white...
    let c = document.createElement("div");
    c.id = "readeasy-dys-tint";

    // styles for c here
    c.style.position = "fixed";
    c.style.top = "0";
    c.style.left = "0";
    c.style.width = "100vw";
    c.style.height = "100vh";
    c.style.background =  tintColor; // tint
    c.style.pointerEvents = "none"; // lets clicks and selections and all pass through the overlay
    c.style.zIndex = "2147483645"; //overshadow all elements but not the adhd line reader

    (document.body || document.documentElement).appendChild(c); // make the browser apply the css;
}

// cleanup function
function dysOff(){
    let styleElement = document.getElementById("readeasy-dys");
    if (styleElement) {
      // if the element exists then remove it
      styleElement.remove();
    }
    let tintElement = document.getElementById("readeasy-dys-tint");
    if (tintElement) {
      // if the element exists then remove it
      tintElement.remove();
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
  } else if (feature === "simplify"){
    createSimpleText();
  } else if (feature === "tts"){
    ttsOn();
  }
}

//function that basically syncs all changes when the new info is changed
function syncChanges() {
  
  //Receive the actual requests after being sent it in the popup
  chrome.storage.local.get(["siteFeatures", "permanentFeatures", "lowVisionMultiplier", "adhdOpacity", "ttsRate", "adhdGap"], (value) => {
    //Load the active and permanent features
    let active = (value.siteFeatures && value.siteFeatures[location.hostname]) || []; // was value.activatedFeatures || []
    let permanent = value.permanentFeatures || [];
    scaleFactor = Number(value.lowVisionMultiplier) || 1;
    adhdOpacity = Number(value.adhdOpacity) || .55;
    ttsRate = Number(value.ttsRate) || 1;
    adhdGapHeight = Number(value.adhdGap) || 90;
    //Set all of them off and then let them activate the ones that are correct
    dysOff();
    lowOff();
    adhdOff();
    // simplify and tts are different. we only turn them off if they aren't picked anymore
    // othwerise simplify would call gemini again every time anything in storage changes
    // which would probably lead to like a ton of api calls
    let allFeatures = active.concat(permanent);
    if (!allFeatures.includes("tts")){
        ttsOff(); 
    }
    //Need to check what they are and run the functions accordingly
    active.forEach((feature) => {
      if(feature != "tts" && feature != "simplify") {
        applyFeature(feature);
      }
    });

    permanent.forEach((feature) => {
      if(feature != "tts" && feature != "simplify") {
        applyFeature(feature);
      }
    });
  });
}

//Initial call

//Update everything when there is a change in activity on the popup
chrome.storage.onChanged.addListener((changes, area) => {
  //If it was a physical change in the popup then sync
  if (area === "local") {
    syncChanges();
  }
})

//If the change was reloading the page then sync but remove the temporary ones
//chrome.storage.local.set({ activatedFeatures: [] }, () => {
  syncChanges();
//});
//add activate clicked power

//simplify text feature

//using treewalker to figure this out (blnpop1 as of now)
// -- i'm changing this - AaravR10
// let walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
//let node = walker.firstChild();

// saves original text of every node we change so simplify can be turned off
let originalTexts = new Map(); 
let simplifyDone = false;
let simplifyRunning = false; // when waiting on gemini
// how many text nodes get sent because whole page too much
const chunkSize = 40;

//utilizing highlight elements to cross reference with user highlights
function collector(area = document.body, range = null) {
    let walker = document.createTreeWalker(area, NodeFilter.SHOW_TEXT);
    //array to store nodes
    let textNodes = [];
    //current node
    let curr;
    while(curr = walker.nextNode()) {
      if(curr.nodeValue.trim().length > 0) {
        const val = curr.parentElement?.tagName;
        if(val != "SCRIPT" && val != "NOSCRIPT" && val != "SVG" && val != "TEMPLATE" && val != "STYLE" && val != "TEXTAREA") { //double check other things later when testing to add onto later
          if(!range || range.intersectsNode(curr))
          textNodes.push(curr);
        }
      }
    }
    //textNodes full of stuff
    return textNodes;
}

//returns an object containing the original array of nodes and the string sepearted with the "$%&" delimeter
function textSaver(nodeArr = collector()) {
  let stringArr = []

  for(let i = 0; i < nodeArr.length; i++) {
    const val = nodeArr[i].nodeValue;
    if(typeof val == "string") {
      stringArr.push(val);
    }
  }
  let totalString = stringArr[0];
  for(let i = 1; i < stringArr.length; i++) {
    const val = stringArr[i];
    totalString = totalString + "$%&" +  val; //delimeter: "$%&" (im not creative enough)
  }
  const totObj = {
    nodeArr,
    totalString
  }
  return totObj;
}

//call this for trigger
//added logic for highlighted window instead.
function createSimpleText() {
    console.log("create simple text function called...")
    // preventing simplifying page twice or calling gemini a ton of times
    if (simplifyRunning) return;
    simplifyRunning = true;
    const selection = window.getSelection();

    let existSelection = false;
    let range;
    if(selection && selection.rangeCount > 0 && selection.toString().trim().length > 0) {
      existSelection = true;
    }
    if(existSelection) {
        if(selection.getRangeAt(0)) {
          range = selection.getRangeAt(0);
        } else {
          simplifyRunning = false;
          range = null;
          return;
        }
    } else {
      simplifyRunning = false;
      console.log("error: no starting selected");
      return;
    }
    //defines where text is highlighted
    //defines which html tags to look through

    let root = range;
    if(range == null) {
      root = document.body;
    } else if(range.commonAncestorContainer.nodeType === Node.TEXT_NODE) {
      root = range.commonAncestorContainer.parentElement;
    } else {
      root = range.commonAncestorContainer;
    }    
   
    const allNodes = collector(root, range);
    console.log("all nodes collected: ", allNodes.length);
    let optimNodes = [];
    for(let i = 0; i < allNodes.length; i++) {
      if(!originalTexts.has(allNodes[i])) {
        optimNodes.push(allNodes[i]);
      }
    }
    if(optimNodes.length === 0) {
      simplifyRunning = false;
      return;
    }
    simplifyChunk(optimNodes, 0);
}

//one chunk -> background js, waits for return, then next chunk
//one at a time so we dont spam api with like 30 requests at once
function simplifyChunk(allNodes, start){
    if (!simplifyRunning) return;

    // no more chunks left
    if (start >= allNodes.length){
        simplifyRunning = false;
        chrome.runtime.sendMessage({type: "simplify_done"});
        simplifyDone = true;
        console.log("simplify finished");
        return;
    }
    const totObj = textSaver(allNodes.slice(start, start + chunkSize));
  chrome.runtime.sendMessage({
    type: "simplify_text",
    text: totObj.totalString
  }, (response) => {
    // if background.js crashed
    if (chrome.runtime.lastError){
        console.log("simplify message failed: ", chrome.runtime.lastError);
    }
    // simplify got turned off while waiting
    if (simplifyRunning){
        putTextBack(totObj.nodeArr, response);
    }
    simplifyChunk(allNodes, start + chunkSize);

  });
}


//write function to use text and put back as nodes. commit for now im tired its late
// relax pal, i gotchu - AaravR10

//WRITE EDGE CASES IN HERE (if gemini messes up delimiters, if gemini didn't provide response)
// uses text from gemini & puts it back into notes

//adds a sweet animation
function putTextBack(nodeArr, response){
    const tagTrack = new Set(); 
    if(!response || typeof response.simplifiedText !== "string") {
      return;
    }
    const pieces = response?.simplifiedText.split("$%&");
    for(let i = 0; i < nodeArr.length; i++){
        if(i >= pieces.length || typeof pieces[i] !== "string") {
          continue; 
        }
        const node = nodeArr[i];
        const oldText = node.nodeValue;
        // save original text just in case
        // like for an undo
        if (!originalTexts.has(node)){
            originalTexts.set(node, oldText);
        }
        // keep spaces at start and end of old text so words dont mash together
        const startSpace = oldText.match(/^\s*/)[0];
        const endSpace = oldText.match(/\s*$/)[0];
        //here's what i was going to write:
        //make sure pieces i exists in the first place
        let newText = pieces[i];
        const parent = node.parentElement;
        //good lord theres some niche edge cases here
        if(pieces[i]) {
          if(parent == null) {
            continue;
          }
        
          newText = newText.trim();
          if (newText.length > 0){
            node.nodeValue = startSpace + newText + endSpace;
          }
        } 

        
        if(pieces[i]) {
          if(!parent) continue;
          if(tagTrack.has(parent)) {
            continue; 
          } else {
            tagTrack.add(parent);
          }
        }
        if(newText.trim().length > 0) {
          parent.style.opacity = "0.25";
          parent.style.transition = "opacity 0.3s ease";
          window.requestAnimationFrame(() => {parent.style.opacity = "0.25"});
        }
        

        setTimeout(
          () => {window.requestAnimationFrame(() => {parent.style.opacity = "1"});}, 300
        )
    }
}

// cleanup function
function simplifyOff(){
    simplifyRunning = false;
    simplifyDone = false;
    originalTexts.forEach((oldText, node) => {
        node.nodeValue = oldText;
    });
    originalTexts.clear();
}

chrome.runtime.onMessage.addListener((request, _sender, _sendResponse) =>{
  if(request.type === "simplify_text_menu") {
    console.log("simplify_text_menu broadcast received. creating simple text...")
    createSimpleText();
  }
})

chrome.runtime.onMessage.addListener((request, _sender, sendResponse) => {
  if(request.type === "simplify_active") {
    const active = window.getSelection().toString().trim().length > 0;
    sendResponse(active);

  }
})

chrome.runtime.onMessage.addListener((request, _sender, _sendResponse) => {
  if(request.type === "undo_text") {
    simplifyOff();
  }
})
//tts - text to speech
function ttsOn(){
  let type;
  if(window.getSelection().toString().trim().length > 0) {
      ttsActive = true;
      console.log("text highlighted!");
      const highlightedString = window.getSelection().toString().trim();

      //clear out old speech gunk
      window.speechSynthesis.cancel();

      const reader = new SpeechSynthesisUtterance(highlightedString);
      reader.rate = ttsRate;
      window.speechSynthesis.speak(reader);

  } else {
    ttsActive = true;
    console.log("text NOT highlighted! Resorting to manual TTS.")
    if(document.querySelector("article")) {
      type = document.querySelector("article");
      console.log("current type: ", type);
    } else if(document.querySelector("main")) {
      type = document.querySelector("main");
      console.log("tts found: ", type);
    } else {
      type = document.body;
      console.log("using entire body");
    }

    let nodeAndStr = textSaver(collector(type));
    let fullNode = nodeAndStr.nodeArr;
    let fullStrArr = [];

    //around here, create logic to filter out navigation elements, like nav, aside, header, and footer. check edge cases [DONE]
    for(let i = 0; i < fullNode.length; i++) {
      const nodeParr = fullNode[i].parentElement;
      if(nodeParr != null && nodeParr.closest("nav, aside, header, footer")) {
        continue;
      }
      
      let val = fullNode[i].nodeValue;

      //absolutley make certain this is true otherwise everything goes to ----
      if(typeof val === "string") {
        fullStrArr.push(val);
      }
    }
    
    
    let chunkArr = [];
    let counter = 0;
    let i = 0;
    while(i < fullStrArr.length) {
      let miniStr = "";
      while(counter < 32 && i < fullStrArr.length) { 
        miniStr += fullStrArr[i].trim() + " ";
        counter++;
        i++;
      } 

      //actually kinda handy edge case ngl
      if(miniStr.trim().length > 0) {
        chunkArr.push(miniStr);
      }
      counter = 0;
      
    }
    console.log("chunk arr length: ", chunkArr.length);
    console.log(chunkArr[0]);
    console.log(chunkArr[1]);
    window.speechSynthesis.cancel();
    console.log("canclled speech to make room for new stuff");

    //so important to set a timeout, otherwise callstack would be overwhelemed
    setTimeout(() => playChunkAt(0, chunkArr), 20);

  }
} 

function ttsOff(){
  ttsActive = false;
  window.speechSynthesis.cancel();
} 


chrome.runtime.onMessage.addListener((request, _sender, _sendResponse) => {
  if(request.type === "cancel") {
    ttsOff();
  } else if (request.type === "pause") {
    window.speechSynthesis.pause();
  } else if (request.type === "resume") {
    window.speechSynthesis.resume();
  }
})

chrome.runtime.onMessage.addListener((request, _sender, _sendResponse) => {
  if(request.type === "read_aloud_selection") {
    ttsOn();
  }
})

chrome.runtime.onMessage.addListener((request, _sender, _sendResponse) => {
  if(request.type === "tts_start") {
    ttsOn();
  }
})
//wow recursion ftw 
//uses a recurive loop to speak all chunks, only after one chunk ends.
function playChunkAt(index, chunks) {
  if(!ttsActive || index >= chunks.length) {
    return;
  } else {
    const reader = new SpeechSynthesisUtterance(chunks[index]);
    reader.rate = ttsRate;
    reader.onend = () => playChunkAt(index + 1, chunks);
    reader.onerror = () => playChunkAt(index +1, chunks)
    window.speechSynthesis.speak(reader);
  }
}