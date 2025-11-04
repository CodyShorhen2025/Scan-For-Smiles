const messages = {
  sad: ["You’ve made it through every hard day so far — and I’ll be here for the next one too."],
  motivation: ["You’ve got this — and I’ve got you."],
  missing: ["I love you… more. End. I win."],
  loved: ["You being you — goofy, bold, honest — is exactly what I fell for."],
  smile: ["You hop around when you’re excited — and it’s the cutest thing I’ve ever seen."],
  anxious: ["You’re not alone in your head. I’m with you in your heart."],
  stressed: ["You’re allowed to be tired. You’re still amazing."],
  insecure: ["You’re not just enough. You’re exceptional. And I’ll remind you every time you forget."]
};

function showMessage(type) {
  const list = messages[type];
  const random = list[Math.floor(Math.random() * list.length)];
  document.getElementById("message").innerText = random;
}