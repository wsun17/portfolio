import GameEnvBackground from '../../../GameEnginev1.1/essentials/GameEnvBackground.js';
import Barrier from '../../../GameEnginev1.1/essentials/Barrier.js';
import PlayerPlatformer from '../../../GameEnginev1.1/essentials/PlayerPlatformer.js';
import PlatformChallenge from '../../../GameEnginev1.1/essentials/PlatformChallenge.js';

class GameLevelPlatformer {
  static displayName = "Jolly Jumper";

  constructor(gameEnv) {
    const path = gameEnv.path;
    this.classes = [
      {
        class: GameEnvBackground,
        data: {
          name: "Winter",
          src: path + "/images/projects/gamify/platformer/winter.png"
        }
      },
      {
        class: Barrier,
        data: { id: "floor", x: 0, y: 0.92, width: 1, height: 0.08, visible: false }
      },
      {
        class: Barrier,
        data: {
          id: "platform-1",
          x: 0.18,
          y: 0.33,
          width: 0.03,
          height: 0.67,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-2",
          x: 0.12,
          y: 0.74,
          width: 0.06,
          height: 0.06,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-3",
          x: 0.01,
          y: 0.56,
          width: 0.07,
          height: 0.06,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-4",
          x: 0.03,
          y: 0.83,
          width: 0.04,
          height: 0.16,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-5",
          x: 0.12,
          y: 0.4,
          width: 0.06,
          height: 0.07,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-6",
          x: 0.2,
          y: 0.46,
          width: 0.03,
          height: 0.53,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-7",
          x: 0.22,
          y: 0.52,
          width: 0.03,
          height: 0.48,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-8",
          x: 0.24,
          y: 0.62,
          width: 0.03,
          height: 0.38,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-9",
          x: 0.26,
          y: 0.73,
          width: 0.03,
          height: 0.27,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-10",
          x: 0.27,
          y: 0.81,
          width: 0.03,
          height: 0.19,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-11",
          x: 0.29,
          y: 0.88,
          width: 0.03,
          height: 0.12,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-12",
          x: 0.3,
          y: 0.95,
          width: 0.03,
          height: 0.06,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-13",
          x: 0.31,
          y: 0.39,
          width: 0.11,
          height: 0.06,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-14",
          x: 0.48,
          y: 0.26,
          width: 0.11,
          height: 0.06,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-15",
          x: 0.62,
          y: 0.43,
          width: 0.13,
          height: 0.06,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-16",
          x: 0.77,
          y: 0.27,
          width: 0.02,
          height: 0.73,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-17",
          x: 0.86,
          y: 0.02,
          width: 0.02,
          height: 0.75,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-18",
          x: 0.78,
          y: 0.46,
          width: 0.03,
          height: 0.05,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-19",
          x: 0.84,
          y: 0.6,
          width: 0.03,
          height: 0.06,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-20",
          x: 0.79,
          y: 0.87,
          width: 0.02,
          height: 0.08,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-21",
          x: 0.97,
          y: 0.93,
          width: 0.01,
          height: 0.07,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-22",
          x: 0.94,
          y: 0.91,
          width: 0.06,
          height: 0.03,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-23",
          x: 0.95,
          y: 0.87,
          width: 0.05,
          height: 0.05,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-24",
          x: 0.96,
          y: 0.84,
          width: 0.03,
          height: 0.04,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-25",
          x: 0.97,
          y: 0.82,
          width: 0.01,
          height: 0.03,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-26",
          x: 0,
          y: 0.98,
          width: 1,
          height: 0.02,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: PlayerPlatformer,
        data: {
          id: "player",
          name: "Player",
          src: path + "/images/projects/gamify/platformer/santa.png",
          SCALE_FACTOR: 8,
          STEP_FACTOR: 1200,
          ANIMATION_RATE: 20,
          INIT_POSITION: { x: 0.1, y: 0.5 },
          pixels: { width: 384, height: 192 },
          orientation: { rows: 2, columns: 4 },
          down: { row: 0, start: 0, columns: 1 },
          left: { row: 1, start: 0, columns: 4 },
          right: { row: 0, start: 0, columns: 4 },
          hitbox: { widthPercentage: 0.2, heightPercentage: 0.2 },
          keypress: { up: 87, left: 65, down: 83, right: 68 },
          gravityAcceleration: 0.4,
          jumpVelocity: 9
        }
      },
      {
        class: PlatformChallenge,
        data: {
          coins: [
            {
              src: path + "/images/projects/gamify/platformer/coin.png",
              x: 0.975,
              y: 0.81,
              pixels: { width: 400, height: 300 },
              size: 0.06
            }
          ],
          enemies: [
            {
              src: path + "/images/projects/gamify/platformer/snowman.png",
              x: 0.6,
              y: 0.39,
              pixels: { width: 308, height: 327 },
              name: "Enemy",
              size: 0.12,
              patrol: 0.08
            },
            {
              src: path + "/images/projects/gamify/platformer/snowman.png",
              x: 0.8,
              y: 0.4,
              pixels: { width: 308, height: 327 },
              name: "Enemy",
              size: 0.12,
              patrol: 0.08
            }
          ]
        }
      }
    ];
  }
}

export default GameLevelPlatformer;
