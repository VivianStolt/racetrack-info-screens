import * as stateManager from '../state.js';

export function addLap(driverId) {
	const state = stateManager.getState();

	// We can assume that the latest session is always the active one
	const session = state.sessions[0];

	if (!session) {
		throw new Error(`Couldn't add lap, session does not exist (${session})`);
	}

	const driver = stateManager.getDriverById(session.id, driverId);

	if (!driver) {
		throw new Error(
			`Couldn't add lap, driver ID ${driverId} does not exist in session ${sessionId}`,
		);
	}

	stateManager.addLap(session, driver);
}
