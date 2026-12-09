import { useCallback, useEffect, useState } from 'react';
import logo from '../assets/logo.png';
import { Button } from '../components/Button.jsx';
import { ConfirmationDialog } from '../components/ConfirmationDialog.jsx';
import { List } from '../components/List.jsx';
import { SessionCard } from '../components/SessionCard.jsx';
import { SessionView } from '../components/SessionView.jsx';
import { Text } from '../components/Text.jsx';
import { Toast } from '../components/Toast.jsx';
import { PlusIcon } from '../icons/PlusIcon.jsx';
import { socket } from '../socket.js';
import './FrontDesk.css';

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
		<main className="front-desk">
			<header className="front-desk__top">
				<img
					className="front-desk__logo"
					src={logo}
					alt="Beachside Racetrack"
					width="192"
					height="79"
				/>
				<Button
					arialabel="Add session"
					type="button"
					onClick={handleAddSession}
					icon={<PlusIcon />}
				>
					ADD SESSION
				</Button>
			</header>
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
				<Text Tag="section" className="front-desk__empty card stack stack--sm">
					<Text Tag="h2" variant="subtitle">
						Choose your view
					</Text>
					<Text Tag="p" variant="body">
						Select one of the sessions below to open up here
					</Text>
				</Text>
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
				className="session-tabs"
				role="tablist"
				list={sessions}
				renderItem={(s) => (
					<SessionCard
						session={s}
						status={handleStatus}
						selected={s.id === selectedSessionId}
						onSelect={setSelectedSessionId}
					/>
				)}
			/>
		</main>
	);
};
