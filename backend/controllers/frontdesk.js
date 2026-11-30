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

export function removeSession(idx) {
	if (idx < 0 || idx > stateManager.getState().sessions.length - 1) {
		console.log(`ERR: Couldn't remove session with index ${idx}`);
		return;
	}
	stateManager.removeSession(idx);
}

export function addDriver(sessionIdx, name) {
	// TODO: validate name?
	const session = stateManager.getState().sessions[sessionIdx];
	if (typeof session === 'undefined') {
		console.log(
			`ERR: Couldn't add driver, session ${sessionIdx} does not exist`,
		);
		return;
	}
	const driverAmount = session.drivers;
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

export function removeDriver(sessionIdx, driverIdx) {
	const session = stateManager.getState().sessions[sessionIdx];

	if (typeof session === 'undefined') {
		console.log(
			`ERR: Couldn't remove driver, session ${sessionIdx} does not exist`,
		);
		return;
	}

	if (driverIdx < 0 || driverIdx > session.drivers.length - 1) {
		console.log(
			`ERR: Couldn't remove driver from session ${sessionIdx} with index ${driverIdx}`,
		);
		return;
	}

	stateManager.removeDriver(session, driverIdx);
}
