import * as stateManager from '../state.js';

export function startRace() {
	const currentState = stateManager.getState();
	if (currentState.raceStatus === 'running') {
		throw new Error(
			`The race ${currentState.currentSession.name} is in progress`,
		);
	}
	if (currentState.sessions.length === 0) {
		throw new Error(`There are currently no sessions in the queue.`);
	}
	stateManager.startRace();
}
