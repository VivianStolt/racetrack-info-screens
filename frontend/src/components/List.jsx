import { Text } from './Text.jsx';

export const List = ({ list, renderItem }) => {
	const items = list.map((item) => (
		<Text key={item.id} Tag="li">
			{renderItem(item)}
		</Text>
	));
	return <Text Tag="ul">{items}</Text>;
};
