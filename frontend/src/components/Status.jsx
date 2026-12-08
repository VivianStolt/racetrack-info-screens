export const Status = ({ status, className = '' }) => {
	const classes = `status ${className}`;
	return <span className={classes}>{status}</span>;
};
