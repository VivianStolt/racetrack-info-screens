export class Session {
	constructor(id) {
		this.id = id;
		this.name = `Session ${id}`;
		this.drivers = [];
	}
}

export class Driver {
	constructor(name, carID) {
		this.name = name;
		this.car = carID;
		this.laps = [];
	}
}
