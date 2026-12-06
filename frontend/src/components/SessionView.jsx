import { SessionHeader } from './SessionHeader.jsx';
import { Text } from './Text.jsx';

export const SessionView = ({ session }) => {
	const driversList = session.drivers.map((driver) => (
		<Text key={driver.car} Tag="tr">
			<Text Tag="td">{driver.car}</Text>
			<Text Tag="td">{driver.name}</Text>
		</Text>
	));
	return (
		<>
			<SessionHeader session={session} />
			<Text Tag="table">
				<Text Tag="thead">
					<Text Tag="tr">
						<Text Tag="th">CAR</Text>
						<Text Tag="th">DRIVER NAME</Text>
					</Text>
				</Text>
				<Text Tag="tbody">{driversList}</Text>
			</Text>
		</>
	);
};
