import * as stateManager from '../state.js';

let timer = null;

export function startRace(onTick) {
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
	timer = setInterval(() => {
		stateManager.tick();
		if (currentState.timeLeft === 0) {
			stateManager.finishRace();
			clearInterval(timer);
		}
		onTick();
	}, 1000);
}
