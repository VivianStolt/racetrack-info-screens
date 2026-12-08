import './Button.css';
/**
 * @param {object} props
 * @param {() => void} [props.onClick]
 * @param {import('react').ReactNode} [props.children]
 * @param {'primary' | 'ghost' | 'secondary'} [props.variant]
 * @param {'sm' | 'md' | 'lg'} [props.size]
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
			className={classes}
			onClick={onClick}
		>
			{icon}
			{children}
		</button>
	);
};
