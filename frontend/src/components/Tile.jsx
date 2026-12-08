import './Tile.css';

/**
 * Large clickable card. Use it for session tabs, race mode cards and car buttons.
 *
 * @param {object} props
 * @param {import('react').ReactNode} [props.children]
 * @param {() => void} [props.onClick]
 * @param {'tab' | 'radio'} [props.role] tab = opens a view, radio = picks one option
 * @param {boolean} [props.selected]
 * @param {'sm' | 'md' | 'lg'} [props.size]
 * @param {'start' | 'center'} [props.align]
 * @param {boolean} [props.disabled]
 * @param {string} [props.className]
 * @param {string} [props.arialabel]
 */
export const Tile = ({
	children,
	onClick = void 0,
	role,
	selected = false,
	size = 'md',
	align = 'start',
	disabled = false,
	className = '',
	arialabel,
}) => {
	const classes = `tile tile--${size} tile--align-${align} ${selected ? 'tile--selected' : ''} ${className}`;

	const selectedAttribute =
		role === 'tab'
			? { 'aria-selected': selected }
			: role === 'radio'
				? { 'aria-checked': selected }
				: {};

	return (
		<button
			type="button"
			role={role}
			className={classes}
			onClick={onClick}
			disabled={disabled}
			aria-label={arialabel}
			{...selectedAttribute}
		>
			{children}
		</button>
	);
};
