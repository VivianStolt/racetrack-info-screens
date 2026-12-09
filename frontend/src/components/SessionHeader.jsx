import { MAX_DRIVERS } from '../config/constants.js';
import { Text } from './Text.jsx';

/**
 * @param {object} props
 * @param {{ name: string, drivers: Array<unknown> }} props.session
 * @param {'sm' | 'lg'} [props.size] sm = inside a session tab (button), lg = view header
 */
export const SessionHeader = ({ session, size = 'lg' }) => {
	const isSmall = size === 'sm';
	return (
		<Text
			Tag={isSmall ? 'span' : 'div'}
			className="session-header stack stack--sm"
		>
			<Text
				Tag={isSmall ? 'span' : 'h3'}
				variant={isSmall ? 'body' : 'subtitle'}
			>
				{session.name}
			</Text>
			<Text
				Tag={isSmall ? 'span' : 'p'}
				variant={isSmall ? 'caption' : 'body'}
				muted
			>
				{session.drivers.length}/{MAX_DRIVERS} drivers
			</Text>
		</Text>
	);
};
