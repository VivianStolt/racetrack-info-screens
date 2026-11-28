import { MAX_DRIVERS } from '../config/constants.js';

const SessionCard = ({ session }) => {
	return (
		<>
			<h3>{session.name}</h3>
			<p>
				{session.drivers.length}/{MAX_DRIVERS} drivers
			</p>
		</>
	);
};

export default SessionCard;
