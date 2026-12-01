export const Button = ({
	onClick,
	children,
	variant = 'primary',
	size = 'md',
	className = '',
	icon,
}) => {
	const classes = `btn btn--${variant} btn--${size} ${className}`;
	return (
		<button type="button" className={classes} onClick={onClick}>
			{children}
		</button>
	);
};
