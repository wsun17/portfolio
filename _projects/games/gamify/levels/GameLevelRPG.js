import GameEnvBackground from '../../../GameEnginev1.1/essentials/GameEnvBackground.js';
import Player from '../../../GameEnginev1.1/essentials/Player.js';
import Npc from '../../../GameEnginev1.1/essentials/Npc.js';
import SplineBarrier from '../../../GameEnginev1.1/essentials/SplineBarrier.js';


class GameLevelBuilder {
  static displayName = "Powerful Presents";

  constructor(gameEnv) {
    const path = gameEnv.path;
    const backgroundData = {
      name: "Sky kingdom",
      src: path + "/images/projects/gamify/rpg/christmas.jpg"
    };
    const playerData = {
      id: "player",
      src: path + "/images/projects/gamify/platformer/santa.png",
      SCALE_FACTOR: 8,
      STEP_FACTOR: 1200,
      ANIMATION_FPS: 20,
      INIT_POSITION: { x: 0.2, y: 0.8 },
      orientation: { rows: 2, columns: 4 },
      down: { row: 0, start: 0, columns: 1 },
      left: { row: 1, start: 0, columns: 4 },
      right: { row: 0, start: 0, columns: 4 },
      downRight: { row: 0, start: 0, columns: 1, rotate: Math.PI / 16 },
      downLeft: { row: 0, start: 0, columns: 1, rotate: -Math.PI / 16 },
      up: { row: 1, start: 0, columns: 4 },
      upRight: { row: 0, start: 0, columns: 4, rotate: -Math.PI / 16 },
      upLeft: { row: 1, start: 0, columns: 4, rotate: Math.PI / 16 },
      hitbox: { widthPercentage: 0.45, heightPercentage: 0.2 }
    };

    const npcData1 = {
      id: "npc-1_Christmas_Spirit",
      greeting: "Deliver chirstmas presents to all of the people here!",
      src: path + "/images/thumbs-up.png",
      SCALE_FACTOR: 5,
      ANIMATION_FPS: 8,
      INIT_POSITION: { x: 0.15, y: 0.65 },
      orientation: { rows: 4, columns: 4 },
      down: { row: 0, start: 0, columns: 3 },
      hitbox: { widthPercentage: 0.1, heightPercentage: 0.2 }
    };
    const npcData2 = {
      id: "npc-2_chill_guy",
      greeting: "Thank you for this great gift!",
      src: path + "/images/gamify/chillguy.png",
      SCALE_FACTOR: 5,
      ANIMATION_FPS: 8,
      INIT_POSITION: { x: 0.25, y: 0.25 },
      orientation: { rows: 4, columns: 3 },
      down: { row: 0, start: 0, columns: 3 },
      hitbox: { widthPercentage: 0.1, heightPercentage: 0.2 }
    };
    const npcData3 = {
      id: "npc-3_fidelity_girl",
      greeting: "I really appreciate this amazing gift!",
      src: path + "/images/gamify/fidelitygirl.png",
      SCALE_FACTOR: 5,
      ANIMATION_FPS: 8,
      INIT_POSITION: { x: 0.65, y: 0.25 },
      orientation: { rows: 1, columns: 1 },
      down: { row: 0, start: 0, columns: 1 },
      hitbox: { widthPercentage: 0.1, heightPercentage: 0.2 }
    };


    const barrierData1 = {
      id: "barrier-8",
      coordinateSpace: "normalized",
      splinePoints: [{"x":0.0075,"y":0.5908},{"x":0.3124,"y":0.5841},{"x":0.1979,"y":0.4011},{"x":0.2057,"y":0.1131},{"x":0.7714,"y":0.0908},{"x":0.8077,"y":0.3654},{"x":0.7153,"y":0.5283},{"x":0.9949,"y":0.5774}]
    };


    this.classes = [
      { class: GameEnvBackground, data: backgroundData },
      { class: Player, data: playerData },
      { class: Npc, data: npcData1 },
      { class: Npc, data: npcData2 },
      { class: Npc, data: npcData3 },
      { class: SplineBarrier, data: barrierData1 }
    ];
  }
}

export default GameLevelBuilder;
