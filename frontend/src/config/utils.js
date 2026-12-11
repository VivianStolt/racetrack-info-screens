export const handleStatus = (sessions, sessionID, state = null) => {
	const statuses = [];
	let key = 0;
	if (sessions[0]?.id === sessionID) {
		key++;
		statuses.push({ id: key, status: 'Next' });
	}
	if (state?.raceStatus !== 'running') {
		key++;
		statuses.push({ id: key, status: 'Not started' });
	}
	return statuses;
};
