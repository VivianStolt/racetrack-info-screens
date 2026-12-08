export const Text = ({ children, Tag, className = '', ...rest }) => {
	return (
		<Tag className={className} {...rest}>
			{children}
		</Tag>
	);
};
