export const PlusIcon = ({ className = '' }) => {
	const classes = `icon ${className}`;
	return (
		<svg
			className={classes}
			aria-hidden="true"
			viewBox="0 0 21 21"
			xmlns="http://www.w3.org/2000/svg"
		>
			<path
				d="M9 12H1.5C0.671573 12 0 11.3284 0 10.5C0 9.67157 0.671573 9 1.5 9H9V1.5C9 0.671573 9.67157 0 10.5 0C11.3284 0 12 0.671573 12 1.5V9H19.5C20.3284 9 21 9.67157 21 10.5C21 11.3284 20.3284 12 19.5 12H12V19.5C12 20.3284 11.3284 21 10.5 21C9.67157 21 9 20.3284 9 19.5V12Z"
				fill="currentColor"
			/>
		</svg>
	);
};
