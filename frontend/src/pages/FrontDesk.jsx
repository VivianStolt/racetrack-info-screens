import { useState } from 'react';
import { ConfirmationDialog } from '../components/ConfirmationDialog.jsx';
import { SessionCard } from '../components/SessionCard.jsx';
import { SessionView } from '../components/SessionView.jsx';
import { SESSIONS } from '../mocks/sessions.js';

export const FrontDesk = () => {
	const [sessions, setSessions] = useState(SESSIONS);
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
		const maxId = Math.max(...sessions.map((session) => session.id), 0);
		setSessions([
			...sessions,
			{ id: maxId + 1, name: `Session ${maxId + 1}`, drivers: [] },
		]);
		setSelectedSessionId(maxId + 1);
	};
	const [isOpen, setIsOpen] = useState(false);
	const handleRemoveSession = (id) => {
		const newSessions = sessions.filter((session) => session.id !== id);
		setSessions(newSessions);
		setSelectedSessionId(newSessions[0]?.id);
		setIsOpen(false);
	};

	return (
		<>
			{selectedSession && <SessionView session={selectedSession} />}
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
