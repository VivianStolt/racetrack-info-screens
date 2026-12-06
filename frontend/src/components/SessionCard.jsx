import { Button } from './Button.jsx';
import { SessionHeader } from './SessionHeader.jsx';

export const SessionCard = ({ session, onSelect }) => {
	return (
		<Button type="button" onClick={() => onSelect(session.id)}>
			<SessionHeader session={session} />
		</Button>
	);
};
