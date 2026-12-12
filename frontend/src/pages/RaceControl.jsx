import { useEffect, useState } from 'react';
import { Button } from '../components/Button.jsx';
import { ConfirmationDialog } from '../components/ConfirmationDialog.jsx';
import { List } from '../components/List.jsx';
import { Status } from '../components/Status.jsx';
import { Text } from '../components/Text.jsx';
import { formatTime, handleStatus } from '../config/utils';
import { socket } from '../socket';

export const RaceControl = () => {
	const [state, setState] = useState(null);
	useEffect(() => {
		const getState = (state) => {
			setState(state);
		};

		socket.on('state:change', getState);
		socket.emit('state:get');

		return () => {
			socket.off('state:change', getState);
		};
	}, []);
	const sessions = state?.sessions ?? [];
	const nextRace = sessions[0];
	const [error, setError] = useState(null);
	const handleStartSession = () => {
		socket.emit('race-control:start', (response) => {
			setError(response.error);
		});
		setConfirm(null);
	};
	const [confirm, setConfirm] = useState(null);
	const confirmations = {
		startRace: {
			question: 'Want to start a race?',
			description: 'This action cannot be undone. Please confirm to continue.',
			onConfirm: handleStartSession,
		},
	};
	const currentConfirm = confirmations[confirm];
	const statuses = handleStatus(sessions, nextRace?.id, state).map((status) => (
		<Status key={status.id} status={status.status} />
	));
	const countDown = formatTime(state?.timeLeft);
	return (
		<main className="race-control">
			<Text Tag="h1">{countDown}</Text>
			{nextRace ? (
				<>
					<Text Tag="h3">{nextRace.name}</Text>
					{statuses}
					<List
						variant="drivers"
						list={nextRace.drivers}
						getKey={(driver) => driver.car}
						renderItem={(d) => (
							<>
								<Text Tag="span" className="car-number">
									{d.car}
								</Text>
								<Text Tag="span">{d.name}</Text>
							</>
						)}
					/>
				</>
			) : (
				<Text Tag="p">No upcoming sessions</Text>
			)}
			{state?.raceStatus !== 'running' ? (
				<>
					<Button
						arialabel="Start race"
						onClick={() => setConfirm('startRace')}
					>
						Start race
					</Button>
					<Status variant="danger" role="alert" hide status={error} />
				</>
			) : (
				<Button arialabel="End session" disabled>
					End Session
				</Button>
			)}
			<ConfirmationDialog
				confirm={confirm}
				question={currentConfirm?.question}
				description={currentConfirm?.description}
				onConfirm={currentConfirm?.onConfirm}
				onCancel={() => setConfirm(null)}
			/>
		</main>
	);
};
