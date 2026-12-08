import { SessionHeader } from './SessionHeader.jsx';
import { Tile } from './Tile.jsx';

export const SessionCard = ({ session, selected = false, onSelect }) => {
	return (
		<Tile
			role="tab"
			size="sm"
			selected={selected}
			onClick={() => onSelect(session.id)}
		>
			<SessionHeader session={session} size="sm" />
		</Tile>
	);
};
