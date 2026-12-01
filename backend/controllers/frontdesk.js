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
		console.log(
			`ERR: Couldn't remove session: session ${sessionId} does not exist`,
		);
		return;
	}

	stateManager.removeSession(session);
}

export function addDriver(sessionId, name) {
	if (name.trim().length === 0) {
		console.log(`ERR: Couldn't add driver, name "${name}" is too short`);
		return;
	}

	const session = stateManager.getSessionById(sessionId);

	if (!session) {
		console.log(
			`ERR: Couldn't add driver, session with ID ${sessionId} does not exist`,
		);
		return;
	}
	const driverAmount = session.drivers.length;
	let carID = 0;

	if (driverAmount > 0) {
		carID = driverAmount;
	}

	if (driverAmount >= 8) {
		return;
	}

	const driver = new Driver(name, carID);
	stateManager.addDriver(session, driver);
}

export function removeDriver(sessionId, driverId) {
	const session = stateManager.getSessionById(sessionId);
	const driver = stateManager.getDriverById(sessionId, driverId);

	if (!session) {
		console.log(
			`ERR: Couldn't remove driver, session ID ${sessionId} does not exist`,
		);
		return;
	} else if (!driver) {
		console.log(
			`ERR: Couldn't remove driver, driver ID ${driverId} does not exist in session ${sessionId}`,
		);
		return;
	}

	stateManager.removeDriver(session, driver);
}
