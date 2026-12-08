import { useCallback, useEffect, useState } from 'react';
import { Button } from '../components/Button.jsx';
import { ConfirmationDialog } from '../components/ConfirmationDialog.jsx';
import { List } from '../components/List.jsx';
import { SessionCard } from '../components/SessionCard.jsx';
import { SessionView } from '../components/SessionView.jsx';
import { Text } from '../components/Text.jsx';
import { Toast } from '../components/Toast.jsx';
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
	const selectedSession = sessions.find(
		(session) => session.id === selectedSessionId,
	);
	const handleAddSession = () => {
		socket.emit('front-desk:addSession');
	};
	const closeToast = useCallback(() => {
		setToastMessage(null);
	}, []);
	const [isOpen, setIsOpen] = useState(false);
	const handleRemoveSession = (id) => {
		socket.emit('front-desk:removeSession', id);

		setSelectedSessionId(null);
		setIsOpen(false);
		setToastMessage('Session deleted');
	};
	const [inputError, setInputError] = useState(null);
	const handleAddDriver = (name) => {
		socket.emit('front-desk:addDriver', selectedSessionId, name, (response) => {
			setInputError(response.error);
		});
	};
	const handleRemoveDriver = (driverID) => {
		socket.emit('front-desk:removeDriver', selectedSessionId, driverID);
	};
	const handleEditDriver = (driverID, newName) => {
		socket.emit('front-desk:editDriver', selectedSessionId, driverID, newName);
	};
	const handleStatus = (sessionID) => {
		if (sessions[0].id === sessionID) {
			return 'Next';
		}
		return '';
	};
	return (
		<>
			{selectedSession ? (
				<SessionView
					session={selectedSession}
					onOpen={setIsOpen}
					onAddDriver={handleAddDriver}
					onRemoveDriver={handleRemoveDriver}
					onEditDriver={handleEditDriver}
					inputError={inputError}
				/>
			) : (
				<>
					<Text Tag="h4">Choose your view</Text>
					<Text Tag="p">Select one of the sessions below to open up here</Text>
				</>
			)}
			<ConfirmationDialog
				isOpen={isOpen}
				question="Are you sure?"
				description="This action will delete the Session"
				onConfirm={() => handleRemoveSession(selectedSessionId)}
				onCancel={() => setIsOpen(false)}
			/>
			{toastMessage && <Toast onClose={closeToast}>{toastMessage}</Toast>}
			<List
				list={sessions}
				renderItem={(s) => (
					<SessionCard
						session={s}
						onSelect={setSelectedSessionId}
						status={handleStatus}
					/>
				)}
			/>
			<Button arialabel="Add session" type="button" onClick={handleAddSession}>
				ADD RACE SESSION
			</Button>
		</>
	);
};
