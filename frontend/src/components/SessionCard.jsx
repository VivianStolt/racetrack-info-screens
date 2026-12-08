import { Button } from './Button.jsx';
import { SessionHeader } from './SessionHeader.jsx';
import { Status } from './Status.jsx';

export const SessionCard = ({ session, onSelect, status }) => {
	return (
		<>
			<Status status={status(session.id)} />
			<Button type="button" onClick={() => onSelect(session.id)}>
				<SessionHeader session={session} />
			</Button>
		</>
	);
};
