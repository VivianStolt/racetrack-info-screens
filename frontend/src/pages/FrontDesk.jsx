import { useEffect, useState } from 'react';
import { ConfirmationDialog } from '../components/ConfirmationDialog.jsx';
import { SessionCard } from '../components/SessionCard.jsx';
import { SessionView } from '../components/SessionView.jsx';
import { Text } from '../components/Text.jsx';
import { socket } from '../socket.js';

export const FrontDesk = () => {
	const [sessions, setSessions] = useState([]);

	useEffect(() => {
		const getSessions = (state) => {
			setSessions(state.sessions);
		};

		socket.on('state:change', getSessions);
		socket.emit('state:get');

		return () => {
			socket.off('state:change', getSessions);
		};
	}, []);

	const [selectedSessionId, setSelectedSessionId] = useState(sessions[0]?.id);
	const sessionItems = sessions.map((session) => (
		<li key={session.id}>
			<SessionCard session={session} onSelect={setSelectedSessionId} />
		</li>
	));
	const selectedSession = sessions.find(
		(session) => session.id === selectedSessionId,
	);
	const handleAddSession = () => {
		socket.emit('front-desk:addSession');
		// const maxId = Math.max(...sessions.map((session) => session.id), 0);
		// setSessions([
		// 	...sessions,
		// 	{ id: maxId + 1, name: `Session ${maxId + 1}`, drivers: [] },
		// ]);
		// setSelectedSessionId(maxId + 1);
	};
	const [isOpen, setIsOpen] = useState(false);
	const handleRemoveSession = (id) => {
		socket.emit('front-desk:removeSession', id);
		// const newSessions = sessions.filter((session) => session.id !== id);
		// setSessions(newSessions);
		setSelectedSessionId(null);
		setIsOpen(false);
	};

	return (
		<>
			{selectedSession ? (
				<SessionView session={selectedSession} />
			) : (
				<>
					<Text Tag="h4">Choose your vew</Text>
					<Text Tag="p">Select one of the sessions below to open up here</Text>
				</>
			)}
			{selectedSessionId && (
				<button
					type="button"
					onClick={() => {
						setIsOpen(true);
					}}
				>
					X
				</button>
			)}
			<ConfirmationDialog
				isOpen={isOpen}
				question="Are you sure?"
				description="This action will delete the Session"
				onConfirm={() => handleRemoveSession(selectedSessionId)}
				onCancel={() => setIsOpen(false)}
			></ConfirmationDialog>
			<ul>{sessionItems}</ul>
			<button type="button" onClick={handleAddSession}>
				ADD RACE SESSION
			</button>
		</>
	);
};
