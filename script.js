const emojiBox = document.getElementById('emojiBox');
const generateBtn = document.getElementById('generateBtn');

const emojis = [
  '😀','😃','😄','😁','😆','🥹','😂','🤣','😊','😇','😍','😘','😎','🤩','🤔','😴',
  '😜','😝','😛','🤗','😏','😒','😞','😭','😡','🤬','🥶','🥵','🤢','🤯','🤠','😈',
  '👻','💀','👽','🤖','🎃','🐶','🐱','🐵','🦄','🐸','🐼','🐧','🐯','🐷','🦊','🐙','🐠',
  '🌸','🌈','🌍','🔥','💧','⚡','🌙','⭐','☀️','❄️','🍕','🍩','🍫','🍔','🍟','🍓',
  '⚽','🏀','🏈','🎮','🎧','🎬','🎨','💻','📱','💡','📷','💎','❤️','💜','💚','🖤'
];

generateBtn.addEventListener('click', () => {
  const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
  emojiBox.textContent = randomEmoji;
  emojiBox.classList.add('animate');
  
  setTimeout(() => {
    emojiBox.classList.remove('animate');
  }, 500);
});
