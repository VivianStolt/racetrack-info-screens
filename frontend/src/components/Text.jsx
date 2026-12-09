import './Text.css';

/**
 * @param {object} props
 * @param {import('react').ReactNode} props.children
 * @param {import('react').ElementType} props.Tag
 * @param {'display' | 'heading' | 'title' | 'subtitle' | 'label' | 'lead' | 'body' | 'caption'} [props.variant]
 * @param {boolean} [props.muted]
 * @param {boolean} [props.bold]
 * @param {string} [props.className]
 * @param {string} [props.role]
 */
export const Text = ({
	children,
	Tag,
	variant,
	muted = false,
	bold = false,
	className = '',
	...rest
}) => {
	const classes = [
		variant && `text text--${variant}`,
		muted && 'text--muted',
		bold && 'text--bold',
		className,
	]
		.filter(Boolean)
		.join(' ');
	return (
		<Tag className={classes || undefined} {...rest}>
			{children}
		</Tag>
	);
};
