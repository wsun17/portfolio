import GameEnvBackground from '../../../GameEnginev1.1/essentials/GameEnvBackground.js';
import ClickerGame from '../../../GameEnginev1.1/essentials/ClickerGame.js';

class GameLevelClicker {
  static displayName = "Clicking clicker";

  constructor(gameEnv) {
    const path = gameEnv.path;
    this.classes = [
      {
        class: GameEnvBackground,
        data: { name: "Background", color: "#3bca7e" }
      },
      {
        class: ClickerGame,
        data: {
          target: {
            name: "Cookie",
            src: path + "/images/projects/gamify/clicker/baseCookie.png"
          },
          targetCount: 2,
          targetSpeed: 0.25,
          goalScore: 10000,
          winMessage: "You did it!",
          powerUps: [
            {
              name: "Cookie Frosting",
              src: path + "/images/projects/gamify/clicker/baseCookie.png",
              cost: 50,
              effect: "per-click",
              amount: 1
            },
            {
              name: "Cookie Dough",
              src: path + "/images/projects/gamify/clicker/baseCookie.png",
              cost: 250,
              effect: "per-click",
              amount: 6
            },
            {
              name: "Christmas Elves",
              src: path + "/images/projects/gamify/clicker/baseCookie.png",
              cost: 500,
              effect: "auto-click",
              amount: 10
            },
            {
              name: "Christmas Factory",
              src: path + "/images/projects/gamify/clicker/baseCookie.png",
              cost: 2500,
              effect: "auto-click",
              amount: 40
            }
          ]
        }
      }
    ];
  }
}

export default GameLevelClicker;

