import { useCallback, useEffect, useState } from 'react';
import { Button } from '../components/Button.jsx';
import { ConfirmationDialog } from '../components/ConfirmationDialog.jsx';
import { SessionCard } from '../components/SessionCard.jsx';
import { SessionView } from '../components/SessionView.jsx';
import { Text } from '../components/Text.jsx';
import { Toast } from '../components/Toast.jsx';
import { CloseIcon } from '../icons/CloseIcon.jsx';
import { socket } from '../socket.js';

export const FrontDesk = () => {
	const [sessions, setSessions] = useState([]);
	const [toastMessage, setToastMessage] = useState(null);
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
		<Text key={session.id} Tag="li">
			<SessionCard session={session} onSelect={setSelectedSessionId} />
		</Text>
	));
	const selectedSession = sessions.find(
		(session) => session.id === selectedSessionId,
	);
	const handleAddSession = () => {
		socket.emit('front-desk:addSession');
	};
	const [isOpen, setIsOpen] = useState(false);
	const handleRemoveSession = (id) => {
		socket.emit('front-desk:removeSession', id);

		setSelectedSessionId(null);
		setIsOpen(false);
		setToastMessage('Session deleted');
	};
	const closeToast = useCallback(() => {
		setToastMessage(null);
	}, []);

	return (
		<>
			{selectedSession ? (
				<SessionView session={selectedSession} />
			) : (
				<>
					<Text Tag="h4">Choose your view</Text>
					<Text Tag="p">Select one of the sessions below to open up here</Text>
				</>
			)}
			{toastMessage && <Toast onClose={closeToast}>{toastMessage}</Toast>}
			{selectedSessionId && (
				<Button
					arialabel="Delete session"
					onClick={() => setIsOpen(true)}
					variant="icon-btn"
					size="sm"
					icon={<CloseIcon />}
				/>
			)}
			<ConfirmationDialog
				isOpen={isOpen}
				question="Are you sure?"
				description="This action will delete the Session"
				onConfirm={() => handleRemoveSession(selectedSessionId)}
				onCancel={() => setIsOpen(false)}
			/>
			<Text Tag="ul">{sessionItems}</Text>
			<Button arialabel="Add session" type="button" onClick={handleAddSession}>
				ADD RACE SESSION
			</Button>
		</>
	);
};
