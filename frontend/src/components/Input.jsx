import { Text } from './Text.jsx';

/**
 * @param {object} props
 * @param {import('react').ReactNode} [props.children]
 * @param {string} [props.className]
 * @param {string} props.name
 * @param {boolean} [props.hideLabel]
 * @param {'text' | 'password' | 'email' | 'tel' | 'url' | 'search' | 'radio'} props.type
 * @param {string} [props.value]
 * @param {boolean} [props.checked]
 */
export const Input = ({
	children,
	type = 'text',
	name,
	className = '',
	value,
	checked = false,
}) => {
	const classes = `${className}`;
	return (
		<Text Tag="label" className={classes}>
			<input type={type} name={name} value={value} defaultChecked={checked} />
			{children}
		</Text>
	);
};
