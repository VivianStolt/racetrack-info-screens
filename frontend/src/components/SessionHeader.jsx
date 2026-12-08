import { MAX_DRIVERS } from '../config/constants.js';
import { Text } from './Text.jsx';
import './SessionHeader.css';

/**
 * @param {object} props
 * @param {{ name: string, drivers: Array<unknown> }} props.session
 * @param {'sm' | 'lg'} [props.size]
 */
export const SessionHeader = ({ session, size = 'lg' }) => {
	const isSmall = size === 'sm';
	return (
		<Text
			Tag={isSmall ? 'span' : 'div'}
			className={`session-header session-header--${size}`}
		>
			<Text Tag={isSmall ? 'span' : 'h3'} className="session-header__name">
				{session.name}
			</Text>
			<Text Tag={isSmall ? 'span' : 'p'} className="session-header__drivers">
				{session.drivers.length}/{MAX_DRIVERS} drivers
			</Text>
		</Text>
	);
};
