import { useState } from 'react';
import { SessionCard } from '../components/SessionCard.jsx';
import { SessionView } from '../components/SessionView.jsx';
import { SESSIONS } from '../mocks/sessions.js';

export const FrontDesk = () => {
	const [sessions, setSessions] = useState(SESSIONS);
	const [selectedSessionId, setSelectedSessionId] = useState(sessions[0].id);
	const sessionItems = sessions.map((session) => (
		<li key={session.id}>
			<SessionCard session={session} onSelect={setSelectedSessionId} />
		</li>
	));
	const selectedSession = sessions.find(
		(session) => session.id === selectedSessionId,
	);
	const handleAddSession = () => {
		const maxId = Math.max(...sessions.map((session) => session.id));
		setSessions([
			...sessions,
			{ id: maxId + 1, name: `Session ${maxId + 1}`, drivers: [] },
		]);
		setSelectedSessionId(maxId + 1);
	};

	return (
		<>
			{selectedSession && <SessionView session={selectedSession} />}

			<ul>{sessionItems}</ul>
			<button
				type="button"
				onClick={() => {
					handleAddSession();
				}}
			>
				ADD RACE SESSION
			</button>
		</>
	);
};
