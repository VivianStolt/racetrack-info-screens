import { MAX_DRIVERS } from '../config/constants.js';
import { Text } from './Text.jsx';

export const SessionHeader = ({ session }) => {
	return (
		<>
			<Text Tag="h3">{session.name}</Text>
			<Text Tag="p">
				{session.drivers.length}/{MAX_DRIVERS} drivers
			</Text>
		</>
	);
};
