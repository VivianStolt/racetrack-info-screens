export class Session {
	constructor(id) {
		this.id = id;
		this.name = `Session ${id + 1}`;
		this.drivers = [];
	}
}

export class Driver {
	constructor(name, carID) {
		this.name = name;
		this.car = carID;
	}
}
