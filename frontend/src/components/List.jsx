import { Text } from './Text.jsx';

/**
 * @param {object} props
 * @param {Array<{ id: string | number }>} props.list
 * @param {(item: any) => import('react').ReactNode} props.renderItem
 * @param {string} [props.className]
 * @param {string} [props.role]
 */
export const List = ({ list, renderItem, className = '', role }) => {
	const items = list.map((item) => (
		<Text key={item.id} Tag="li" role={role ? 'presentation' : undefined}>
			{renderItem(item)}
		</Text>
	));
	return (
		<Text Tag="ul" className={className} role={role}>
			{items}
		</Text>
	);
};
