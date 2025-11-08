document.addEventListener('DOMContentLoaded', () => {
  console.log('PeerPoints script loaded in browser');

  let users = [
    { name: "Tanushree", points: 1200 },
    { name: "Aarav", points: 980 },
    { name: "Mia", points: 860 }
  ];

  function renderBoard() {
    const board = document.querySelector('.board');
    board.innerHTML = '';
    users.sort((a,b)=>b.points-a.points).forEach((u,i)=>{
      const card = document.createElement('div');
      card.className = 'user-card';
      card.innerHTML = `<h3>${i+1}. ${u.name}</h3><p class="points">${u.points} pts</p>`;
      board.appendChild(card);
    });
  }

  function simulateLiveUpdates() {
    users.forEach(u => u.points += Math.floor(Math.random()*30));
    renderBoard();
  }

  renderBoard();
  setInterval(simulateLiveUpdates, 3000);
});
/