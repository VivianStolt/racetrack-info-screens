export const CloseIcon = ({ className = '' }) => {
	const classes = `icon ${className}`;
	return (
		<svg
			className={classes}
			aria-hidden="true"
			viewBox="0 0 18 18"
			xmlns="http://www.w3.org/2000/svg"
		>
			<path
				d="M15.6421 1.5L8.57107 8.57107M8.57107 8.57107L1.5 15.6421M8.57107 8.57107L15.6421 15.6421M8.57107 8.57107L1.5 1.5"
				strokeWidth="3"
				strokeLinecap="round"
				stroke="currentColor"
			/>
		</svg>
	);
};
