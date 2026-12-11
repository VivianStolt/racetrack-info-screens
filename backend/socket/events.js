import { ACCESS_KEYS } from '../config/constants.js';
import * as frontdesk from '../controllers/frontdesk.js';
import * as racecontrol from '../controllers/racecontrol.js';
import * as stateManager from '../state.js';

function initConnections(io) {
	io.on('connection', (socket) => {
		socket.join('public');

		registerFrontDesk(io, socket);
		registerRaceControl(io, socket);

		socket.on('setupConnection', (station) => {
			setupConnection(socket, station);
		});

		console.log(`[SERVER]: Client connected: ${socket.id}`);
	});
}

function setupConnection(socket, station) {
	if (station in ACCESS_KEYS) {
		socket.join('private');
	}

	socket.data = { station: station };
	console.log(`[SERVER]: ${socket.id} connected to ${station}`);
}

function onRequest(socket, event, handler) {
	socket.on(event, async (...args) => {
		const lastArg = args[args.length - 1];
		const ack = typeof lastArg === 'function' ? args.pop() : undefined;

		try {
			const result = await handler(...args);
			ack?.({ ok: true, ...(result ?? {}) });
		} catch (err) {
			console.error(`[socket ${socket.id}] ${event} failed`, err);
			ack?.({ ok: false, error: err.message });
		}
	});
}

function registerFrontDesk(io, socket) {
	onRequest(socket, 'state:get', () => {
		io.to('public').emit('state:change', stateManager.getState());
	});
	onRequest(socket, 'front-desk:addSession', () => {
		frontdesk.addSession();

		io.to('public').emit('state:change', stateManager.getState());
	});

	onRequest(socket, 'front-desk:removeSession', (idx) => {
		frontdesk.removeSession(idx);

		io.to('public').emit('state:change', stateManager.getState());
	});

	onRequest(socket, 'front-desk:addDriver', (sessionId, name) => {
		frontdesk.addDriver(sessionId, name);

		io.to('public').emit('state:change', stateManager.getState());
	});

	onRequest(socket, 'front-desk:removeDriver', (sessionId, driverId) => {
		frontdesk.removeDriver(sessionId, driverId);

		io.to('public').emit('state:change', stateManager.getState());
	});

	onRequest(socket, 'front-desk:editDriver', (sessionId, driverId, newName) => {
		frontdesk.editDriver(sessionId, driverId, newName);

		io.to('public').emit('state:change', stateManager.getState());
	});
}

function registerRaceControl(io, socket) {
	onRequest(socket, 'race-control:start', () => {
		if (socket.data.station !== '/race-control') {
			throw new Error('Not allowed');
		}
		racecontrol.startRace();

		io.to('public').emit('state:change', stateManager.getState());
	});
}

export { initConnections };
