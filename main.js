import { Game } from './game/engine.js';

const canvas = document.getElementById('game');
const game = new Game(canvas);
game.start();
