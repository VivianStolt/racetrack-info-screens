import { useState } from 'react';
import { SessionCard } from '../components/SessionCard.jsx';
import { SessionView } from '../components/SessionView.jsx';
import { SESSIONS } from '../mocks/sessions.js';

export const FrontDesk = () => {
	const [selectedSessionId, setSelectedSessionId] = useState(SESSIONS[0].id);
	const sessionItems = SESSIONS.map((session) => (
		<li key={session.id}>
			<SessionCard session={session} onSelect={setSelectedSessionId} />
		</li>
	));
	const selectedSession = SESSIONS.find(
		(session) => session.id === selectedSessionId,
	);
	return (
		<>
			{selectedSession && <SessionView session={selectedSession} />}

			<ul>{sessionItems}</ul>
		</>
	);
};
