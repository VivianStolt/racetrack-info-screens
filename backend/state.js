const state = {
	raceMode: 'safe',
	timeLeft: 0,
	sessions: [],
};

export function getState() {
	return state;
}

export function addSession(session) {
	state.sessions.push(session);
}

export function removeSession(idx) {
	state.sessions.splice(idx, 1);
}

export function addDriver(session, driver) {
	session.drivers.push(driver);
}

export function removeDriver(session, driverIdx) {
	session.drivers.splice(driverIdx, 1);
}
