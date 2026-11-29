import { useState } from 'react';
import { SessionCard } from '../components/SessionCard.jsx';
import { SESSIONS } from '../mocks/sessions.js';

export const FrontDesk = () => {
	const [selectedSessionId, setSelectedSessionId] = useState(undefined);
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
			{selectedSessionId && <p>{selectedSession?.name}</p>}

			<ul>{sessionItems}</ul>
		</>
	);
};
