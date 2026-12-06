import { Input } from './Input.jsx';

export const StationRadio = ({ stations }) => {
	return stations.map((station) => (
		<Input
			key={station.value}
			type="radio"
			name="station"
			value={station.value}
			checked={station.value === '/front-desk'}
		>
			{station.name}
		</Input>
	));
};
