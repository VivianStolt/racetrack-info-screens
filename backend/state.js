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

export function removeSession(session) {
	const index = state.sessions.indexOf(session);

	state.sessions.splice(index, 1);
}

export function addDriver(session, driver) {
	session.drivers.push(driver);
}

export function removeDriver(session, driver) {
	const index = session.drivers.indexOf(driver);

	session.drivers.splice(index, 1);
}

export function editDriver(session, driver, newName) {
	const index = session.drivers.indexOf(driver);

	session.drivers[index].name = newName;
}

export function addLap(session, driver) {
	const index = session.drivers.indexOf(driver);

	session.drivers[index].laps.push(Date.now());
}

export function getSessionById(id) {
	const index = state.sessions.findIndex((session) => session.id === id);
	if (index === -1) {
		return undefined;
	}

	return state.sessions[index];
}

export function getDriverById(sessionId, driverId) {
	const session = getSessionById(sessionId);

	if (!session) {
		return undefined;
	}

	const driverIndex = session.drivers.findIndex(
		(driver) => driver.car === driverId,
	);
	if (driverIndex === -1) {
		return undefined;
	}

	return session.drivers[driverIndex];
}
