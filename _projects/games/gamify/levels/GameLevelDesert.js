import GameEnvBackground from '/assets/js/GameEnginev1.1/essentials/GameEnvBackground.js';
import PlayerDriver from '/assets/js/GameEnginev1.1/essentials/PlayerDriver.js';
import LapRace from '/assets/js/GameEnginev1.1/essentials/LapRace.js';
import Character from '/assets/js/GameEnginev1.1/essentials/Character.js';
import SplineBarrier from '/assets/js/GameEnginev1.1/essentials/SplineBarrier.js';

class GameLevelRacing {
  static displayName = "WinterRace";

  constructor(gameEnv) {
    const path = gameEnv.path;
    this.classes = [
      {
        class: GameEnvBackground,
        data: {
          name: "Winter Track",
          src: path + "/images/projects/gamebuilder/templates/racing/Winter_Track.png"
        }
      },
      {
        class: PlayerDriver,
        data: {
          id: "car-1",
          name: "Red Car",
          src: path + "/images/projects/gamebuilder/templates/racing/Directions_red_car.png",
          SCALE_FACTOR: 10,
          STEP_FACTOR: 1100,
          heading: Math.PI / 2,
          rotateWithHeading: true,
          INIT_POSITION: { x: 0.44, y: 0.775 },
          pixels: { width: 1536, height: 1024 },
          orientation: { rows: 4, columns: 4 },
          up: { row: 3, start: 0, columns: 1 },
          hitbox: { widthPercentage: 0.55, heightPercentage: 0.55 },
          keypress: { up: 87, left: 65, down: 83, right: 68 },
          driverPhysics: { maxSpeed: 6, acceleration: 0.2 }
        }
      },
      {
        class: PlayerDriver,
        data: {
          id: "car-2",
          name: "Blue Car",
          src: path + "/images/projects/gamebuilder/templates/racing/Directions_blue_car.png",
          SCALE_FACTOR: 10,
          STEP_FACTOR: 1100,
          heading: Math.PI / 2,
          rotateWithHeading: true,
          INIT_POSITION: { x: 0.44, y: 0.8250000000000001 },
          pixels: { width: 1536, height: 1024 },
          orientation: { rows: 4, columns: 4 },
          up: { row: 3, start: 0, columns: 1 },
          hitbox: { widthPercentage: 0.55, heightPercentage: 0.55 },
          keypress: { up: 38, left: 37, down: 40, right: 39 },
          driverPhysics: { maxSpeed: 6, acceleration: 0.2 }
        }
      },
      {
        class: Character,
        data: {
          id: "obstacle-1",
          src: path + "/images/projects/gamebuilder/templates/racing/BoxObstacle.png",
          SCALE_FACTOR: 10,
          INIT_POSITION: { x: 0.71, y: 0.62 },
          pixels: { width: 676, height: 369 },
          orientation: { rows: 1, columns: 1 },
          hitbox: { widthPercentage: 0.5, heightPercentage: 0.5 }
        }
      },
      {
        class: Character,
        data: {
          id: "obstacle-2",
          src: path + "/images/projects/gamebuilder/templates/racing/BoxObstacle.png",
          SCALE_FACTOR: 10,
          INIT_POSITION: { x: 0.13, y: 0.84 },
          pixels: { width: 676, height: 369 },
          orientation: { rows: 1, columns: 1 },
          hitbox: { widthPercentage: 0.5, heightPercentage: 0.5 }
        }
      },
      {
        class: Character,
        data: {
          id: "obstacle-3",
          src: path + "/images/projects/gamebuilder/templates/racing/BoxObstacle.png",
          SCALE_FACTOR: 10,
          INIT_POSITION: { x: 0.25, y: 0.57 },
          pixels: { width: 676, height: 369 },
          orientation: { rows: 1, columns: 1 },
          hitbox: { widthPercentage: 0.5, heightPercentage: 0.5 }
        }
      },
      {
        class: Character,
        data: {
          id: "obstacle-4",
          src: path + "/images/projects/gamebuilder/templates/racing/BoxObstacle.png",
          SCALE_FACTOR: 10,
          INIT_POSITION: { x: 0.2, y: 0.22 },
          pixels: { width: 676, height: 369 },
          orientation: { rows: 1, columns: 1 },
          hitbox: { widthPercentage: 0.5, heightPercentage: 0.5 }
        }
      },
      {
        class: Character,
        data: {
          id: "obstacle-5",
          src: path + "/images/projects/gamebuilder/templates/racing/BoxObstacle.png",
          SCALE_FACTOR: 10,
          INIT_POSITION: { x: 0.64, y: 0.23 },
          pixels: { width: 676, height: 369 },
          orientation: { rows: 1, columns: 1 },
          hitbox: { widthPercentage: 0.5, heightPercentage: 0.5 }
        }
      },
      {
        class: Character,
        data: {
          id: "obstacle-6",
          src: path + "/images/projects/gamebuilder/templates/racing/BoxObstacle.png",
          SCALE_FACTOR: 10,
          INIT_POSITION: { x: 0.14, y: 0.8 },
          pixels: { width: 676, height: 369 },
          orientation: { rows: 1, columns: 1 },
          hitbox: { widthPercentage: 0.5, heightPercentage: 0.5 }
        }
      },
      {
        class: Character,
        data: {
          id: "obstacle-7",
          src: path + "/images/projects/gamebuilder/templates/racing/BoxObstacle.png",
          SCALE_FACTOR: 10,
          INIT_POSITION: { x: 0.28, y: 0.59 },
          pixels: { width: 676, height: 369 },
          orientation: { rows: 1, columns: 1 },
          hitbox: { widthPercentage: 0.5, heightPercentage: 0.5 }
        }
      },
      {
        class: Character,
        data: {
          id: "obstacle-8",
          src: path + "/images/projects/gamebuilder/templates/racing/BoxObstacle.png",
          SCALE_FACTOR: 10,
          INIT_POSITION: { x: 0.17, y: 0.16 },
          pixels: { width: 676, height: 369 },
          orientation: { rows: 1, columns: 1 },
          hitbox: { widthPercentage: 0.5, heightPercentage: 0.5 }
        }
      },
      {
        class: SplineBarrier,
        data: {
          id: "barrier-5",
          coordinateSpace: "normalized",
          visible: false,
          splinePoints: [
            { x: 0.4511, y: 0.9584 },
            { x: 0.8044, y: 0.9294 },
            { x: 0.92, y: 0.8468 },
            { x: 0.9288, y: 0.637 },
            { x: 0.876, y: 0.6124 },
            { x: 0.8287, y: 0.5834 },
            { x: 0.9574, y: 0.5633 },
            { x: 0.9971, y: 0.3892 },
            { x: 0.9541, y: 0.2709 },
            { x: 0.8584, y: 0.2084 },
            { x: 0.7109, y: 0.1682 },
            { x: 0.5105, y: 0.1347 },
            { x: 0.3102, y: 0.1325 },
            { x: 0.1209, y: 0.1503 },
            { x: 0.0416, y: 0.2307 },
            { x: 0.0339, y: 0.3222 },
            { x: 0.0152, y: 0.4896 },
            { x: 0.078, y: 0.5611 },
            { x: 0.2045, y: 0.5544 },
            { x: 0.1099, y: 0.628 },
            { x: 0.0251, y: 0.8155 },
            { x: 0.1044, y: 0.9048 },
            { x: 0.3344, y: 0.9048 },
            { x: 0.4269, y: 0.9361 },
            { x: 0.4335, y: 0.9405 },
            { x: 0.4434, y: 0.9561 }
          ]
        }
      },
      {
        class: SplineBarrier,
        data: {
          id: "barrier-6",
          coordinateSpace: "normalized",
          visible: false,
          splinePoints: [
            { x: 0.3322, y: 0.323 },
            { x: 0.1836, y: 0.3654 },
            { x: 0.2948, y: 0.4346 },
            { x: 0.3432, y: 0.6198 },
            { x: 0.2706, y: 0.7203 },
            { x: 0.6922, y: 0.7247 },
            { x: 0.6779, y: 0.6265 },
            { x: 0.7131, y: 0.4189 },
            { x: 0.9024, y: 0.4122 },
            { x: 0.33, y: 0.3252 }
          ]
        }
      },
      {
        class: LapRace,
        data: {
          totalLaps: 3,
          finishLine: { x: 0.5, top: 0.764, bottom: 0.864 },
          checkpoint: { x: 0.5, top: 0.21, bottom: 0.28 }
        }
      }
    ];
  }
}

export default GameLevelRacing;