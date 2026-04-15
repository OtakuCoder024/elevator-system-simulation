export default class Elevator {
  constructor() {
    this.currentFloor = 0;
    this.stops = 0;
    this.floorsTraversed = 0;
    this.requests = [];
    this.riders = [];
  }

  dispatch() {
    while (this.requests.length) {
      this.goToFloor(this.requests[0]);
    }
    this.checkReturnToLoby();
  }

  goToFloor(person) {
    while (this.currentFloor !== person.currentFloor) {
      if (person.currentFloor > this.currentFloor) this.moveUp();
      else this.moveDown();
    }
    this.hasPickup();

    while (this.riders.length) {
      while (this.riders.length && this.riders.some(r => r.dropOffFloor > this.currentFloor)) {
        this.moveUp();
      }
      while (this.riders.length && this.riders.some(r => r.dropOffFloor < this.currentFloor)) {
        this.moveDown();
      }
    }
  }

  moveUp() {
    this.currentFloor++;
    this.floorsTraversed++;
    if (this.hasStop()) {
      this.stops++;
      this.hasPickup();
      this.hasDropoff();
    }
  }

  moveDown() {
    if (this.currentFloor > 0) {
      this.currentFloor--;
      this.floorsTraversed++;
      if (this.hasStop()) {
        this.stops++;
        this.hasPickup();
        this.hasDropoff();
      }
    }
  }

  hasStop() {
    return (
      this.riders.some((rider) => rider.dropOffFloor === this.currentFloor) ||
      this.requests.some((request) => request.currentFloor === this.currentFloor)
    );
  }

  hasPickup() {
    const pickups = this.requests.filter(
      (request) => request.currentFloor === this.currentFloor
    );

    this.riders.push(...pickups);
    this.requests = this.requests.filter(
      (request) => request.currentFloor !== this.currentFloor
    );
  }

  hasDropoff() {
    this.riders = this.riders.filter(
      (rider) => rider.dropOffFloor !== this.currentFloor
    );
  }

  checkReturnToLoby() {
    if (new Date().getHours() < 12 && !this.riders.length) {
      return true;
    }
    return false;
  }

  returnToLoby() {
    while (this.currentFloor > 0) {
      this.moveDown();
    }
  }

  reset() {
    this.currentFloor = 0;
    this.stops = 0;
    this.floorsTraversed = 0;
    this.riders = [];
  }
}
