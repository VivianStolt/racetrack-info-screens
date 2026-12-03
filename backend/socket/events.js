import { ACCESS_KEYS } from '../config/constants.js';
import * as frontdesk from '../controllers/frontdesk.js';

function initConnections(io) {
	io.on('connection', (socket) => {
		socket.join('public');

		socket.on('setupConnection', (station) => {
			setupConnection(socket, station);
		});
		socket.on('message', (msg) => {
			receiveMessage(socket, msg);
		});

		socket.on('front-desk:addSession', () => {
			frontdesk.addSession();
		});

		socket.on('front-desk:removeSession', (idx) => {
			frontdesk.removeSession(idx);
		});

		socket.on('front-desk:addDriver', (sessionIdx, name) => {
			frontdesk.addDriver(sessionIdx, name);
		});

		socket.on('front-desk:removeDriver', (sessionIdx, driverIdx) => {
			frontdesk.removeDriver(sessionIdx, driverIdx);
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

function receiveMessage(socket, msg) {
	console.log(`[SERVER]: ${socket.data.station}: ${msg}`);
}

export { initConnections };
