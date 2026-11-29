import { MAX_DRIVERS } from '../config/constants.js';

export const SessionCard = ({ session, onSelect }) => {
	return (
		<button type="button" onClick={() => onSelect(session.id)}>
			<h3>{session.name}</h3>
			<p>
				{session.drivers.length}/{MAX_DRIVERS} drivers
			</p>
		</button>
	);
};
