const brainGames = {
  solo: {
    title: 'Solo (Sudoku)',
    url: 'https://www.chiark.greenend.org.uk/~sgtatham/puzzles/js/solo.html',
    hint: 'Choose a difficulty from the Type menu, then start a new puzzle.',
    source: "Simon Tatham's Portable Puzzle Collection",
    sourceUrl: 'https://www.chiark.greenend.org.uk/~sgtatham/puzzles/'
  },
  towers: {
    title: 'Towers',
    url: 'https://www.chiark.greenend.org.uk/~sgtatham/puzzles/js/towers.html',
    hint: 'Open Type to choose the grid size and puzzle difficulty.',
    source: "Simon Tatham's Portable Puzzle Collection",
    sourceUrl: 'https://www.chiark.greenend.org.uk/~sgtatham/puzzles/'
  },
  mines: {
    title: 'Mines',
    url: 'https://www.chiark.greenend.org.uk/~sgtatham/puzzles/js/mines.html',
    hint: 'Open Type > Custom to set the field size and mine count.',
    source: "Simon Tatham's Portable Puzzle Collection",
    sourceUrl: 'https://www.chiark.greenend.org.uk/~sgtatham/puzzles/'
  },
  net: {
    title: 'Net',
    url: 'https://www.chiark.greenend.org.uk/~sgtatham/puzzles/js/net.html',
    hint: 'Open Type > Custom to change the grid and add barriers.',
    source: "Simon Tatham's Portable Puzzle Collection",
    sourceUrl: 'https://www.chiark.greenend.org.uk/~sgtatham/puzzles/'
  },
  fifteen: {
    title: 'Fifteen',
    url: 'https://www.chiark.greenend.org.uk/~sgtatham/puzzles/js/fifteen.html',
    hint: 'Open Type > Custom to set the board size.',
    source: "Simon Tatham's Portable Puzzle Collection",
    sourceUrl: 'https://www.chiark.greenend.org.uk/~sgtatham/puzzles/'
  },
  samegame: {
    title: 'Same Game',
    url: 'https://www.chiark.greenend.org.uk/~sgtatham/puzzles/js/samegame.html',
    hint: 'Open Type > Custom to change the board size and number of colors.',
    source: "Simon Tatham's Portable Puzzle Collection",
    sourceUrl: 'https://www.chiark.greenend.org.uk/~sgtatham/puzzles/'
  },
  snake: {
    title: 'Snake',
    url: 'https://bodhiprotocol.github.io/snake-game/',
    hint: 'Choose Kid or Adult speed, then use an arrow key or on-screen arrow to start.',
    source: 'Snake by BodhiProtocol (MIT)',
    sourceUrl: 'https://github.com/BodhiProtocol/snake-game'
  },
  invaders: {
    title: 'Andromeda Invaders',
    url: '../games/andromeda-invaders.html',
    sandbox: 'allow-scripts allow-forms',
    hint: 'Press Play or Space/P to start, then move with ←/→ or A/D. Music is off; sound effects remain.',
    source: 'Andromeda Invaders by Susam Pal (MIT, autoplay disabled)',
    sourceUrl: 'https://github.com/susam/invaders'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const gameDialog = document.getElementById('gameDialog');
  const gameFrame = document.getElementById('brainGameFrame');
  const gameTitle = document.getElementById('gamePlayerTitle');
  const gameHint = document.getElementById('gamePlayerHint');
  const externalLink = document.getElementById('openGameExternal');
  const closeButton = document.getElementById('closeGameDialog');
  const sourceLink = document.getElementById('gameSourceLink');

  if (!gameDialog || !gameFrame || !gameTitle || !gameHint || !externalLink || !closeButton || !sourceLink) {
    console.error('SafeNet could not initialize Brain Games: required game dialog controls are missing.');
    return;
  }

  let activeLauncher = null;

  document.querySelectorAll('[data-game-launch]').forEach((button) => {
    button.addEventListener('click', () => {
      const game = brainGames[button.dataset.gameLaunch];
      if (!game) {
        console.error(`SafeNet could not launch unknown brain game: ${button.dataset.gameLaunch}.`);
        return;
      }

      activeLauncher = button;
      gameTitle.textContent = game.title;
      gameHint.textContent = game.hint;
      gameFrame.setAttribute('sandbox', game.sandbox || 'allow-scripts allow-same-origin allow-forms');
      externalLink.href = game.url;
      externalLink.hidden = false;
      sourceLink.href = game.sourceUrl;
      sourceLink.textContent = game.source;
      gameFrame.title = `${game.title} game`;
      gameFrame.hidden = false;
      gameDialog.showModal();
      closeButton.focus({ preventScroll: true });
      gameFrame.src = game.url;

      if (window.lucide) lucide.createIcons();
    });
  });

  closeButton.addEventListener('click', () => gameDialog.close());

  gameDialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    gameDialog.close();
  });

  gameDialog.addEventListener('click', (event) => {
    if (event.target === gameDialog) gameDialog.close();
  });

  gameDialog.addEventListener('close', () => {
    gameFrame.src = 'about:blank';
    gameFrame.hidden = true;
    externalLink.hidden = true;

    if (activeLauncher) activeLauncher.focus({ preventScroll: true });
    activeLauncher = null;
  });
});
