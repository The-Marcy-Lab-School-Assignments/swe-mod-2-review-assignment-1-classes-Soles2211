// Problem 2: Composition - Team and Player
// Implement your Player and Team classes below

class Player {
  constructor(name, position, jerseyNumber) {
    this.name = name;
    this.position = position;
    this.jerseyNumber = jerseyNumber;
  }
}

class Team {
  #starters = [];
  #bench = [];

  constructor(name) {
    this.name = name;
  }

  addBenchPlayer(player) {
    this.#bench.push(player);
  }

  getStarters() {
    return this.#starters;
  }

  getBench() {
    return this.#bench;
  }

  getPlayerCount() {
    return this.#bench.length + this.#starters.length;
  }

  moveToBench(name) {
    let index = this.#starters.findIndex((starter) => starter.name === name);
    if (index !== -1) {
      let benchKid = this.#starters.splice(index, 1) [0];
      this.#bench.push(benchKid);
      return true;
    }
    return false;
  }

  moveToStarters(name) {
    let index = this.#bench.findIndex((ben) => ben.name === name);
    if (index !== -1) {
      let starter = this.#bench.splice(index, 1) [0];
      this.#starters.push(starter);
      return true;
    }
    return false;
  }
}

module.exports = { Player, Team };
