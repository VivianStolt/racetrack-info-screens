import './Status.css';

/**
 * @param {object} props
 * @param {import('react').ReactNode} props.status
 * @param {'default' | 'safe' | 'hazard' | 'danger'} [props.variant]
 * @param {string} [props.className]
 * @param {string} [props.role]
 */
export const Status = ({
	status,
	variant = 'default',
	className = '',
	role,
}) => {
	const classes = `status status--${variant} ${className}`;
	return (
		<span className={classes} role={role}>
			{status}
		</span>
	);
};
