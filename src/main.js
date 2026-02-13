import './style.css'
import Game from './core/Game.js'

console.log('Game starting...');

const canvas = document.getElementById('game-canvas');
const game = new Game(canvas);
game.start();
