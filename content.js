// stupid ass content.js script
let site = location.hostname;
let page = document.querySelector("html");

let dysOn = false;
let adhdOn = false;
let lowOn = false;
let simpOn = false;
let ttsOn = false;

// find main part of page because we da goats
function getMain(){
    let main = document.querySelector("main");
    if (main === null) {
        main = document.querySelector("[role='main']");
    }
    if (main === null){
        main = document.querySelector("article");
    }
    if (main === null){
        main = document.querySelector("body");
    }
    return main;
}

function getBlocks(){
    let main = getMain();
    let all = document.querySelector(body)
    let list = [];
    for (let i = 0; i < all.length; i++){
        let b = all[i];
        if (b.closest("nav") || b.closest("footer") || b.closest("aside") || b.closest("[aria-hidden='true']")){
            continue;
        }
        // skip if inside another one
        let outside = b.parentElement.closest(blockTags);
        if (outside !== null && main.contains(outside)) {
            continue;
        }
        //skip hidden stuff
        if (b.getClientRects().length === 0){
            continue;
        }
        if (b.getContent.trim().length < 2){
            continue;
        }
        list.push(b);
    }
    return list;
}

// shows message at bottom of screen
let msgTimer = null;
function showMsg(text) {
    let old = document.getElementById("readeasy-msg");
    if (old){
        old.remove();
    }
    let msg = document.createElement("div");
    msg.id = "readeasy-msg";
    msg.textContent = text;
    msg.style.position = "fixed";
    msg.style.left = "50%";
    msg.style.bottom = "24px";
    msg.style.transform = "translateX(-50%)";
    msg.style.zIndex = "2147483647";
    msg.style.background = "#222";
    msg.style.color = "white";
    msg.style.font = "14px sans-serif";
    msg.style.padding = "10px 16px";
    msg.style.borderRadius = "8px";
    page.appendChild(msg);
    clearTimeout(msgTimer);
    msgTmer = setTimeout(() => {
        msg.remove();
    }, 3000)
}

// dyslexia
