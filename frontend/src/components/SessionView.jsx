import { SessionHeader } from './SessionHeader.jsx';

export const SessionView = ({ session }) => {
	const driversList = session.drivers.map((driver) => (
		<tr key={driver.car}>
			<td>{driver.car}</td>
			<td>{driver.name}</td>
		</tr>
	));
	return (
		<>
			<SessionHeader session={session} />
			<table>
				<thead>
					<tr>
						<th>CAR</th>
						<th>DRIVER NAME</th>
					</tr>
				</thead>
				<tbody>{driversList}</tbody>
			</table>
		</>
	);
};
