import { FrontDeskIcon } from '../icons/FrontDeskIcon.jsx';
import { LapLineTrackerIcon } from '../icons/LapLineTrackerIcon.jsx';
import { RaceControlIcon } from '../icons/RaceControlIcon.jsx';
import { Input } from './Input.jsx';
import { Text } from './Text.jsx';
import './Tile.css';

const STATION_ICONS = {
	'/front-desk': FrontDeskIcon,
	'/race-control': RaceControlIcon,
	'/lap-line-tracker': LapLineTrackerIcon,
};

export const StationRadio = ({ stations }) => {
	return (
		<div className="tile-grid" role="radiogroup" aria-label="Station">
			{stations.map((station) => {
				const Icon = STATION_ICONS[station.value];
				return (
					<Input
						key={station.value}
						type="radio"
						name="station"
						value={station.value}
						checked={station.value === '/front-desk'}
						className="tile tile--outline tile--lg"
						icon={Icon && <Icon className="icon--lg" />}
					>
						<Text Tag="span" variant="heading">
							{station.name}
						</Text>
					</Input>
				);
			})}
		</div>
	);
};
