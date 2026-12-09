import './Tile.css';

/**
 * @param {object} props
 * @param {import('react').ReactNode} [props.children]
 * @param {() => void} [props.onClick]
 * @param {string} [props.href]
 * @param {'tab' | 'radio'} [props.role]
 * @param {boolean} [props.selected]
 * @param {'default' | 'outline'} [props.variant]
 * @param {'sm' | 'md' | 'lg'} [props.size]
 * @param {'start' | 'center'} [props.align]
 * @param {boolean} [props.disabled]
 * @param {string} [props.className]
 * @param {string} [props.arialabel]
 */
export const Tile = ({
	children,
	onClick = void 0,
	href,
	role,
	selected = false,
	variant = 'default',
	size = 'md',
	align = 'start',
	disabled = false,
	className = '',
	arialabel,
}) => {
	const classes = `tile tile--${variant} tile--${size} tile--align-${align} ${selected ? 'tile--selected' : ''} ${className}`;

	const selectedAttribute =
		role === 'tab'
			? { 'aria-selected': selected }
			: role === 'radio'
				? { 'aria-checked': selected }
				: {};

	if (href) {
		return (
			<a href={href} className={classes} aria-label={arialabel}>
				{children}
			</a>
		);
	}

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
