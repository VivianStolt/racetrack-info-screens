import './Button.css';
/**
 * @param {object} props
 * @param {() => void} [props.onClick]
 * @param {import('react').ReactNode} [props.children]
 * @param {'primary' | 'secondary' | 'ghost' | 'switch'} [props.variant]
 * @param {'sm' | 'md' | 'lg'} [props.size]
 * @param {boolean} [props.selected] for toggles like the switch (sets aria-pressed)
 * @param {boolean} [props.disabled]
 * @param {string} [props.className]
 * @param {import('react').ReactNode} [props.icon]
 * @param {'button' | 'submit' | 'reset'} [props.type]
 * @param {string} [props.arialabel]
 */
export const Button = ({
	onClick = void 0,
	children = '',
	variant = 'primary',
	size = 'md',
	selected,
	disabled = false,
	className = '',
	icon = null,
	type = 'button',
	arialabel,
}) => {
	const classes = `btn btn--${variant} btn--${size} ${className}`;
	return (
		<button
			type={type}
			aria-label={arialabel}
			aria-pressed={selected}
			className={classes}
			onClick={onClick}
			disabled={disabled}
		>
			{icon}
			{children}
		</button>
	);
};
