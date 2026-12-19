let dyslexiaButton = document.getElementById("dyslexia_but");
let adhdButton = document.getElementById("adhd_but");
let lowVisionButton = document.getElementById("lowVis_but");
let simplifyButton = document.getElementById("simplify_but");
let ttsButton = document.getElementById("tts_but");
let activateButton = document.getElementById("activate");
let modernButton = document.getElementById("modern");
let classicButton = document.getElementById("classic");
let visionSlider = document.getElementById("vision_slider");
let visionMultiplierLabel = document.getElementById("vision_multiplier");
let visionLabel = document.getElementById("vision_label");
let modeInfoLabel = document.querySelector(".mode-info");
let visionSliderRow = document.getElementById("vision_slider_row");

let ttsButtons = document.getElementById("tts_buttons");

let ttsToggle = document.getElementById("tts_toggle");
//true means plays false means paused
let toggleState = true;
//let ttsResume = document.getElementById("tts_resume");
let ttsCancel = document.getElementById("tts_cancel");


//Easy scaling for features and implementing toggles
let features = [dyslexiaButton, adhdButton, lowVisionButton, simplifyButton, ttsButton];
let dysCount = 0;
let adhdCount = 0;
let lowCount = 0;
let simplifyCount = 0;
let ttsCount = 0;

async function getSiteHost() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  try { return new URL(tab.url).hostname; } catch (e) { return null; }
}

// UPDATED BY svaki: modifying base colors to be more strongly contrasting (all are of the same shade)
let baseColor = "#000037";//black
let singColor = "#00008a"; // medium/dark blue
let doubColor = "#0000ff"; // darkest blue

function getCurrentState(count, save) {
  if (count % 3 === 1) return "single";
  if (count % 3 === 2) return "double";
  return "off";
}

function refreshFeatureVisuals() {
  setColor(dyslexiaButton, dysCount, true);
  setColor(adhdButton, adhdCount, true);
  setColor(lowVisionButton, lowCount, true);
  setColor(simplifyButton, simplifyCount, true);
  setColor(ttsButton, ttsCount, true);
}

// needs to be updated because of the new modern feature

function setColor(element, count, save) {

  const isModern = document.body.classList.contains("modern");
  const state = getCurrentState(count, save);
  element.dataset.state = state;

  if(isModern) {
    element.style.backgroundColor = "";
  } else if (state === "single") {
    element.style.backgroundColor = singColor;
  } else if (state === "double") {
    element.style.backgroundColor = doubColor;
  } else {
    element.style.backgroundColor = baseColor;
  }

  //Show the multiplier for only the lowvision when it is activated permanently or temporarily and hide otherwise
  if (element === lowVisionButton && count % 3 >= 1) {
    visionLabel.style.display = "block";
    if (visionSliderRow) visionSliderRow.style.display = "flex";
    visionSlider.style.display = "block";
    visionMultiplierLabel.style.display = "block";
  } else if (element === lowVisionButton) {
    visionLabel.style.display = "none";
    if (visionSliderRow) visionSliderRow.style.display = "none";
    visionSlider.style.display = "none";
    visionMultiplierLabel.style.display = "none";
  }

  if( element === ttsButton && count % 3 >= 1) {
    ttsButtons.style.display = "flex";
    ttsToggle.style.display = "";
   // ttsResume.style.display = "block";
    ttsCancel.style.display = ""; 
  } else if (element === ttsButton) {
    ttsButtons.style.display = "none";
    ttsToggle.style.display = "none";
   // ttsResume.style.display = "none";
    ttsCancel.style.display = "none";
  }
}

/*
//Load the corresponding color of the buttons based on presses
chrome.storage.local.get(["dysCount", "adhdCount", "lowCount", "simplifyCount", "ttsCount"], (count) => {
//Reset the count and make it the basic normal color if the previous entry was either a temporary or just normal color anyways
  if (count.dysCount % 3 == 2) {
    dysCount = count.dysCount;
  } else {
    dysCount = 0;
  }
  if (count.adhdCount % 3 == 2) {
    adhdCount = count.adhdCount;
  } else {
    adhdCount = 0;
  }
  if (count.lowCount % 3 == 2) {
    lowCount = count.lowCount;
    visionLabel.style.display = "block";
    visionSlider.style.display = "block";
    visionMulitplierLabel.style.display = "block";
  } else {
    lowCount = 0;
    visionLabel.style.display = "none";
    visionSlider.style.display = "none";
    visionMulitplierLabel.style.display = "none";
  }
  if (count.simplifyCount % 3 == 2) {
    simplifyCount = count.simplifyCount;
  } else {
    simplifyCount = 0;
  }
  if (count.ttsCount % 3 == 2) {
    ttsCount = count.ttsCount;
  } else {
    ttsCount = 0;
  }
//Should make it so that the temporary feature is turned off and update the list so that only permanent still show
  activateTheFeatures();
  setColor(dyslexiaButton, dysCount, true);
  setColor(adhdButton, adhdCount, true);
  setColor(lowVisionButton, lowCount, true);
  setColor(simplifyButton, simplifyCount, true);
  setColor(ttsButton, ttsCount, true);
});
*/

function normalizeSavedCount(val) {
  return (Number(val) || 0) % 3 === 2 ? 2 : 0;
}

chrome.storage.local.get(["dysCount", "adhdCount", "lowCount", "simplifyCount", "ttsCount", "siteFeatures"], async (data) => {
  const host = await getSiteHost();
  const site = (data.siteFeatures && host && data.siteFeatures[host]) || [];

  // green (2) if saved as permanent, else yellow (1) if saved for this site, else off (0)
  const start = (saved, name) =>
    normalizeSavedCount(saved) === 2 ? 2 : (site.includes(name) ? 1 : 0);

  dysCount = start(data.dysCount, "dyslexia");
  adhdCount = start(data.adhdCount, "adhd");
  lowCount = start(data.lowCount, "lowVision");
  //will either be yellow or grey, since they are different special features
  simplifyCount = 0;
  ttsCount = 0; 


  refreshFeatureVisuals(); 
  updateSimplifyButtton(); 
})

//Handles the color scheming for toggles when single and double tapped given button
function toggle(element) {
  let item = element.id.toLowerCase();
  let count = 0;
  element.addEventListener('click', async () => {
    if (item === "dyslexia_but") {
      dysCount++;
      count = dysCount;
    } else if (item === "adhd_but") {
      adhdCount++;
      count = adhdCount;
    }else if (item === "lowvis_but") {
      lowCount++;
      count = lowCount;
    }else if (item === "simplify_but") {
      simplifyCount = (simplifyCount + 1) % 2;
      count = simplifyCount;
    }else if (item === "tts_but") {
      ttsCount = (ttsCount + 1) % 2;
      count = ttsCount;
    } 
    chrome.storage.local.set({
      dysCount,
      adhdCount,
      lowCount,
      simplifyCount,
      ttsCount
    })
    setColor(element, count, false);
  });
}



//adds the toggle functionality to all of the feature buattons
for (let i = 0; i < features.length; i++){
  toggle(features[i]);
}

/*
//Right now this does not remove the ones that are not currently selected
activateButton.addEventListener('click', async () => {
  //stores the features that are currently permanent (clicked twice)
  let permanent = [];
  //permanent and temp together that need to be called
  let activate = [];
  //Check all features to see which should be called and which should also be saved
  if (dysCount%3 === 1) {
    activate.push("dyslexia");
  }
  if (dysCount % 3 === 2) {
    activate.push("dyslexia");
    permanent.push("dyslexia")
  }

  if (adhdCount%3 === 1) {
    activate.push("adhd");
  }
  if (adhdCount % 3 === 2) {
    activate.push("adhd");
    permanent.push("adhd")
  }

  if (lowCount%3 === 1) {
    activate.push("lowVision");
  }
  if (lowCount % 3 === 2) {
    activate.push("lowVision");
    permanent.push("lowVision")
  }

  if (simplifyCount%3 === 1) {
    activate.push("simplify");
  }
  if (simplifyCount % 3 === 2) {
    activate.push("simplify");
    permanent.push("simplify")
  }

  if (ttsCount%3 === 1) {
    activate.push("tts");
  }
  if (ttsCount % 3 === 2) {
    activate.push("tts");
    permanent.push("tts")
  }

  //Send the actual requests to the ocntent.js
  await chrome.storage.local.set({ activatedFeatures: activate, permanentFeatures: permanent });
  //Store the slider multiplier so that when the activate button is pressed it is stored.
  await chrome.storage.local.set({ lowVisionMultiplier: Number(visionSlider.value) });
  chrome.runtime.sendMessage({
    message: "tts" 
  });
});
*/

activateButton.addEventListener('click', async () => {
  const counts = {
    dyslexia: dysCount,
    adhd: adhdCount,
    lowVision: lowCount,
    simplify: simplifyCount,
    tts: ttsCount
  };
  const temp = [];        // yellow, this tab only
  const permanent = [];   // green, all sites
  for (const [name, c] of Object.entries(counts)) {
    if (c % 3 === 1) temp.push(name);
    if (c % 3 === 2) permanent.push(name);
  }

  const host = await getSiteHost();
  const { siteFeatures = {} } = await chrome.storage.local.get("siteFeatures");
  if (host) {
    if (temp.length) siteFeatures[host] = temp;
    else delete siteFeatures[host];
  }

  await chrome.storage.local.set({
    permanentFeatures: permanent,
    siteFeatures: siteFeatures,
    lowVisionMultiplier: Number(visionSlider.value)
  })

  if(ttsCount === 1) {
    const [tab] = await chrome.tabs.query({active: true, currentWindow: true}); 
    chrome.tabs.sendMessage(tab.id, {type: "tts_start"}, () => {
      //needed this stupid callbacks the errors kept getting on my nerves
      if(chrome.runtime.lastError) {
        console.error("message failed to get sent: ", chrome.runtime.lastError.message);
        return;
      }
    });
  }
  if(simplifyCount === 1) {
    const [tab] = await chrome.tabs.query({active: true, currentWindow: true});
    console.log("simplify_text_menu being broadcasted");
    chrome.tabs.sendMessage(tab.id, {type: "simplify_text_menu"}, () => {
      if(chrome.runtime.lastError) {
        console.error("message failed to get sent: ", chrome.runtime.lastError.message); 
        return;
      }
    });
  }
});


chrome.runtime.onMessage.addListener((request, _sender, _sendResponse) => {
  if(request.type === "simplify_done") {
    simplifyCount = 0;
    chrome.storage.local.set({ simplifyCount });
    setColor(simplifyButton, 0, false); 
    updateSimplifyButtton();
  }
})

async function updateSimplifyButtton() {
  const [tab] = await chrome.tabs.query({ 
    active: true, 
    currentWindow: true
  })
  console.log("simplify_active being broadcasted");
  chrome.tabs.sendMessage(tab.id, {type: "simplify_active"}, (response) => {
    if(chrome.runtime.lastError) {
        console.error("message failed to get sent: ", chrome.runtime.lastError.message);
        return;
    }
    simplifyButton.disabled = !response;
    if(!response) {
      setColor(simplifyButton, 0, false); 
    }
  });
  
}


async function ttsButtonHandling(message) {
  const [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true
  })
  if(!tab?.id) return;
  chrome.tabs.sendMessage(tab.id, {type: message}, () => {
      if(chrome.runtime.lastError) {
        console.error("message failed to get sent: ", chrome.runtime.lastError.message);
        return;
      }
  });
}

ttsToggle.addEventListener('click', async () => {
  if(toggleState) {
    ttsButtonHandling("pause");
    ttsToggle.textContent = "▶ Play";
    toggleState = !toggleState;
  } else {
    ttsButtonHandling("resume");
    ttsToggle.textContent = "⏸ Pause";
    toggleState = !toggleState;
  }
}); 

ttsCancel.addEventListener('click', async () => {
  ttsButtonHandling("cancel");
  ttsCount = 0;
  chrome.storage.local.set({ ttsCount  });
  setColor(ttsButton, 0, false);
  ttsToggle.textContent = "⏸ Pause";
  toggleState = true;
}); 

/*
async function activateTheFeatures(){
  //stores the features that are currently permanent (clicked twice)
  let permanent = [];
  //permanent and temp together that need to be called
  let activate = [];
  //Check all features to see which should be called and which should also be saved
  if (dysCount%3 === 1) {
    activate.push("dyslexia");
  }
  if (dysCount % 3 === 2) {
    activate.push("dyslexia");
    permanent.push("dyslexia")
  }

  if (adhdCount%3 === 1) {
    activate.push("adhd");
  }
  if (adhdCount % 3 === 2) {
    activate.push("adhd");
    permanent.push("adhd")
  }

  if (lowCount%3 === 1) {
    activate.push("lowVision");
  }
  if (lowCount % 3 === 2) {
    activate.push("lowVision");
    permanent.push("lowVision")
  }

  if (simplifyCount%3 === 1) {
    activate.push("simplify");
  }
  if (simplifyCount % 3 === 2) {
    activate.push("simplify");
    permanent.push("simplify")
  }

  if (ttsCount%3 === 1) {
    activate.push("tts");
  }
  if (ttsCount % 3 === 2) {
    activate.push("tts");
    permanent.push("tts")
  }

  //Send the actual requests to the ocntent.js
  await chrome.storage.local.set({ activatedFeatures: activate, permanentFeatures: permanent });
  //Store the slider multiplier so that when the activate button is pressed it is stored.
  await chrome.storage.local.set({ lowVisionMultiplier: Number(visionSlider.value)});
}
*/

//Keeps track of which style is in use currently
function setPopMode(mode) {
  //Deletes the class
  document.body.classList.remove("classic", "modern");

  // to update the button. the current version gets greater bolding than the other version.
  if (mode === "modern") {
    modernButton.style.fontWeight = "bold";
    classicButton.style.fontWeight = "250";
    if (modeInfoLabel) {
      modeInfoLabel.textContent = "Gray: off  ··· Yellow: this site  ···  Green: all sites";
    }
  } else {
    classicButton.style.fontWeight = "bold";
    modernButton.style.fontWeight = "250";
    if (modeInfoLabel) {
      modeInfoLabel.textContent = "Single tap for current website · Double tap for all websites"
    }
  }

  //Applies the correct style class to body
  document.body.classList.add(mode);
  refreshFeatureVisuals();
  chrome.storage.local.set({ popMode: mode });
}

modernButton.addEventListener('click', async () => {
  setPopMode("modern");
});

classicButton.addEventListener('click', async () => {
  setPopMode("classic");
})

//Save the state of the style effects
chrome.storage.local.get(["popMode"], (data) => {
  if (data.popMode === "modern") {
    setPopMode("modern");
  } else {
    setPopMode("classic");
  }
});



// SETTINGS PAGE SETUP - done by svaki
const settingsButton = document.getElementById("settings");                 // button to open settings
const closeDrawerButton = document.getElementById("close-drawer-button");   // button to close drawer (the 'x')
const drawer = document.getElementById("settings-drawer");                  // the drawer (the whole aside)
const backdrop = document.getElementById("drawer-backdrop");                // the backdrop to gray out the rest of the screen
// modernButton and classicButton are defined at the start :)

// function to set drawer open
function setDrawerOpen (isOpen) {
  drawer.classList.toggle("is-open", isOpen);
  backdrop.hidden = !isOpen;
  settingsButton.setAttribute("aria-expanded", String(isOpen));
}

settingsButton.addEventListener("click", () => setDrawerOpen(true));
closeDrawerButton.addEventListener("click", () => setDrawerOpen(false));
// you can also close by hitting the backdrop
backdrop.addEventListener("click", () => setDrawerOpen(false));

//Get the value for the vision multiplier visionSlider
visionSlider.addEventListener('input', async () => {
  const val = Number(visionSlider.value);
  visionMultiplierLabel.textContent = val;
  chrome.storage.local.set({ lowVisionMultiplier: val });
})

// extension multiplier: extension_multiplier
let extensionSlider = document.getElementById("extension_slider");
let extensionMultiplierLabel = document.getElementById("extension_multiplier");
const originalFontSizes = new WeakMap();

// function to multiply all extension sizes :)
function extensionMultiplier (extFontMult) {
  const mult = Number(extFontMult);

  if (!Number.isFinite(mult) || mult <= 0) return;

  document.querySelectorAll("body *").forEach((el) => {
    if (!originalFontSizes.has(el)) {
      const computedSize = parseFloat(getComputedStyle(el).fontSize);
      if (Number.isFinite(computedSize)) {
        originalFontSizes.set(el, computedSize);
      }
    }

    const baseSize = originalFontSizes.get(el);
    if (baseSize !== undefined) {
      el.style.fontSize = `${baseSize * mult}px`;
    }
  });
}

// This version doesn't save to chrome local storage.
/* extensionSlider.addEventListener('change', async () => {
  const mult = Number(extensionSlider.value);
  extensionMultiplierLabel.textContent = mult;
  extensionMultiplier(mult);
}) */

let adhdOpacitySlider = document.getElementById("adhd_opacity_slider");
let adhdOpacityLabel = document.getElementById("adhd_opacity_multiplier");
let adhdGapSlider = document.getElementById("adhd_gap_slider");
let adhdGapLabel = document.getElementById("adhd_gap_multiplier");
adhdGapSlider.addEventListener("input", () => {
  const height = Number(adhdGapSlider.value);
  adhdGapLabel.textContent = height;
  chrome.storage.local.set({ adhdGap: height });
});
adhdOpacitySlider.addEventListener("input", () => {
  const opacity = Number(adhdOpacitySlider.value);
  adhdOpacityLabel.textContent = opacity;
  chrome.storage.local.set({ adhdOpacity: opacity });
});
// save and apply slider value when changed
extensionSlider.addEventListener("input", () => {
  const mult = Number(extensionSlider.value);
  extensionMultiplierLabel.textContent = mult;
  extensionMultiplier(mult);
  chrome.storage.local.set({extensionMultiplier: mult});
})

// reset buttons next to slidrs
document.querySelectorAll(".reset-button").forEach((but) => {
  but.addEventListener("click", () => {
    const slider = document.getElementById(but.dataset.target);
    const label = document.getElementById(but.dataset.label);
    const storageKey = but.dataset.storage;
    if (!slider) return;

    const defaultVal = Number(slider.dataset.default ?? slider.defaultValue);
    slider.value = defaultVal;
    if(label) label.textContent = defaultVal;

    if (slider.id === "extension_slider") {
      extensionMultiplier(defaultVal);
    }
    if (storageKey) {
      chrome.storage.local.set({ [storageKey]: defaultVal });
    }
  });
});

// restore the saved slider value when the popup opens
chrome.storage.local.get(["extensionMultiplier", "adhdOpacity", "adhdGap", "lowVisionMultiplier"], (data) => {
  if (data.extensionMultiplier !== undefined) {
    const mult = Number(data.extensionMultiplier);
    extensionSlider.value = mult;
    extensionMultiplierLabel.textContent = mult;
    extensionMultiplier(mult);
  }

  //Save the opacity and load it back wqhen extension opens agian
  if (data.adhdOpacity !== undefined) {
    const opacity = Number(data.adhdOpacity);
    adhdOpacitySlider.value = opacity;
     adhdOpacityLabel.textContent = opacity;
  }

  if (data.adhdGap !== undefined) {
    const height = Number(data.adhdGap);
    adhdGapSlider.value = height;
    adhdGapLabel.textContent = height;
  }

  if (data.lowVisionMultiplier !== undefined) {
    const x = Number(data.lowVisionMultiplier);
    visionSlider.value = x;
    visionMultiplierLabel.textContent = x;
  }
})
