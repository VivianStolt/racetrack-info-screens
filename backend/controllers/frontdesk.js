import { Driver, Session } from '../models/sessions.js';
import * as stateManager from '../state.js';

export function addSession() {
	const currentState = stateManager.getState();
	let newIndex = 0;

	if (currentState.sessions.length > 0) {
		newIndex = currentState.sessions[currentState.sessions.length - 1].id + 1;
	}

	const session = new Session(newIndex);
	stateManager.addSession(session);
}

export function removeSession(sessionId) {
	const session = stateManager.getSessionById(sessionId);
	if (!session) {
		console.error(
			`ERR: Couldn't remove session: session ${sessionId} does not exist`,
		);
		return;
	}

	stateManager.removeSession(session);
}

export function addDriver(sessionId, name) {
	const session = stateManager.getSessionById(sessionId);

	if (!name) {
		console.error(`ERR: Name not provided`);
		return;
	}

	if (!session) {
		console.error(
			`ERR: Couldn't add driver, session with ID ${sessionId} does not exist`,
		);
		return;
	}

	if (session.drivers.length >= 8) {
		console.error(`ERR: Session is full`);
		return;
	}

	name = name.trim();
	if (!validateName(name, session)) {
		console.error(`ERR: Invalid name`);
		return;
	}

	const carID = getNextFreeCar(session.drivers);

	const driver = new Driver(name, carID);
	stateManager.addDriver(session, driver);
}

export function removeDriver(sessionId, driverId) {
	if (driverId === null || driverId === undefined) {
		console.error('ERR: Driver ID not provided');
		return;
	}

	const session = stateManager.getSessionById(sessionId);
	const driver = stateManager.getDriverById(sessionId, driverId);

	if (!session) {
		console.error(
			`ERR: Couldn't remove driver, session ID ${sessionId} does not exist`,
		);
		return;
	} else if (!driver) {
		console.error(
			`ERR: Couldn't remove driver, driver ID ${driverId} does not exist in session ${sessionId}`,
		);
		return;
	}

	stateManager.removeDriver(session, driver);
}

function getNextFreeCar(drivers) {
	if (drivers.length === 0) {
		return 0;
	}

	const IDs = [];
	drivers.forEach((driver) => {
		IDs.push(driver.car);
	});

	IDs.sort();

	for (let i = 0; i < IDs.length; i++) {
		if (i !== IDs[i]) {
			return i;
		}
	}

	return IDs.length;
}

function validateName(name, session) {
	if (name.length === 0) {
		return false;
	}

	if (
		session.drivers.find(
			(driver) => driver.name.toLowerCase() === name.toLowerCase(),
		)
	) {
		return false;
	}

	return true;
}
