/* Floating Emojis */

function createEmoji(){

const container =
document.querySelector(
".floating-container"
);

if(!container) return;

const emoji =
document.createElement("div");

emoji.classList.add(
"emoji"
);

emoji.innerText = "🥰";

emoji.style.left =
Math.random() * 100 + "%";

emoji.style.animationDuration =
(6 + Math.random() * 4) + "s";

container.appendChild(
emoji
);

setTimeout(() => {

emoji.remove();

},10000);
}

setInterval(
createEmoji,
1000
);

/* Random Messages */

const messages = [

"Drink water 💖",

"You're doing better than you think.",

"Stop overthinking for 5 minutes.",

"I'm proud of you.",

"Go eat something.",

"You got this.",

"Life is better with you in it.",

"Take a small break.",

"Your favourite annoying person believes in you.",

"You matter more than you know.",

"Smile idiot 😭💖",

"oyee pgl",

"what are you doing, okeyy keep doing",

"why dont you dance, pta hai na teko dance ek art hai art",

"I'm always with you ruruu",

"Eat chocolate ",

"Play a game",

"Hurrr",


];

let availableMessages =
[...messages];

function showMessage(){

if(
availableMessages.length
=== 0
){

availableMessages =
[...messages];
}

const randomIndex =
Math.floor(
Math.random()
*
availableMessages.length
);

const selectedMessage =
availableMessages[
randomIndex
];

availableMessages.splice(
randomIndex,
1
);

const box =
document.getElementById(
"message"
);

if(box){

box.innerText =
selectedMessage;
}
}