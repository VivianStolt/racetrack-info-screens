import { FrontDeskIcon } from '../icons/FrontDeskIcon.jsx';
import { LapLineTrackerIcon } from '../icons/LapLineTrackerIcon.jsx';
import { RaceControlIcon } from '../icons/RaceControlIcon.jsx';
import { Input } from './Input.jsx';
import { Text } from './Text.jsx';
import './Tile.css';

const STATION_SPECIFICS = {
	'/front-desk': [FrontDeskIcon, 'Receptionist'],
	'/race-control': [RaceControlIcon, 'Safety Official'],
	'/lap-line-tracker': [LapLineTrackerIcon, 'Lap-line Observer'],
};

export const StationRadio = ({ stations }) => {
	return (
		<div className="tile-grid" role="radiogroup" aria-label="Station">
			{stations.map((station) => {
				const Icon = STATION_SPECIFICS[station.value][0];
				const muted_text = STATION_SPECIFICS[station.value][1];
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
						<Text Tag="p" muted bold>
							{muted_text}
						</Text>
					</Input>
				);
			})}
		</div>
	);
};
