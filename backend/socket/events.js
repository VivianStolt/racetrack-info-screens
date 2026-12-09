import session from 'express-session';
import { ACCESS_KEYS } from '../config/constants.js';
import * as frontdesk from '../controllers/frontdesk.js';
import * as stateManager from '../state.js';

function initConnections(io) {
	io.use(async (socket, next) => {
		if (socket.data.station in ACCESS_KEYS) {
			try {
				const accessKey = socket.handshake.auth.accessKey ?? {};
				const envKeyName = config.ACCESS_KEYS[socket.data.station];

				if (!envKeyName || typeof accessKey !== 'string') {
					throw new Error('unauthorized');
				}

				const expectedKey = process.env[envKeyName];
				if (!expectedKey || accessKey !== expectedKey) {
					throw new Error('unauthorized');
				}

				next();
			} catch {
				next(new Error('unauthorized'));
			}
		}

		next();
	});

	io.on('connection', (socket, ack) => {
		socket.join('public');

		socket.on('setupConnection', (station) => {
			setupConnection(io, socket, station);
		});

		console.log(`[SERVER]: Client connected: ${socket.id}`);
	});
}

function setupConnection(io, socket, station) {
	socket.data.station = station;

	if (socket.data.station in ACCESS_KEYS) {
		socket.join('private');
	}

	registerFrontDesk(io, socket);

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

export { initConnections };
