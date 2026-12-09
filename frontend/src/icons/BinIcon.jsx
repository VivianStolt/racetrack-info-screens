export const BinIcon = ({ className = '' }) => {
	const classes = `icon ${className}`;
	return (
		<svg
			className={classes}
			aria-hidden="true"
			viewBox="0 0 21 24"
			xmlns="http://www.w3.org/2000/svg"
		>
			<path
				d="M3.9375 24C3.22 24 2.60313 23.7378 2.08688 23.2133C1.57063 22.6889 1.3125 22.0622 1.3125 21.3333V4H0V1.33333H6.5625V0H14.4375V1.33333H21V4H19.6875V21.3333C19.6875 22.0622 19.4294 22.6889 18.9131 23.2133C18.3969 23.7378 17.78 24 17.0625 24H3.9375ZM17.0625 4H3.9375V21.3333H17.0625V4ZM6.5625 18.6667H9.1875V6.66667H6.5625V18.6667ZM11.8125 18.6667H14.4375V6.66667H11.8125V18.6667Z"
				fill="currentColor"
			/>
		</svg>
	);
};
