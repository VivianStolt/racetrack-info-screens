import { SessionHeader } from './SessionHeader.jsx';

export const SessionCard = ({ session, onSelect }) => {
	return (
		<button type="button" onClick={() => onSelect(session.id)}>
			<SessionHeader session={session} />
		</button>
	);
};
