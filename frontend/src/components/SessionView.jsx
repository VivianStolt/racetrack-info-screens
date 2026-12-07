import { AddDriverIcon } from '../icons/AddDriverIcon.jsx';
import { BinIcon } from '../icons/BinIcon.jsx';
import { CloseIcon } from '../icons/CloseIcon.jsx';
import { PenIcon } from '../icons/PenIcon.jsx';
import { PlusIcon } from '../icons/PlusIcon.jsx';
import { Button } from './Button.jsx';
import { Input } from './Input.jsx';
import { SessionHeader } from './SessionHeader.jsx';
import { Text } from './Text.jsx';

export const SessionView = ({
	session,
	onOpen,
	onAddDriver,
	onRemoveDriver,
	onEditDriver,
}) => {
	const driversList = session.drivers.map((driver) => (
		<Text key={driver.car} Tag="tr">
			<Text Tag="td">{driver.car}</Text>
			<Text Tag="td">{driver.name}</Text>
			<Text Tag="td">
				<Button
					type="button"
					arialabel="Edit driver"
					onClick={() => onEditDriver}
					icon={<PenIcon />}
				/>
				<Button
					type="button"
					arialabel="Remove driver"
					onClick={() => onRemoveDriver(driver.car)}
					icon={<BinIcon />}
				/>
			</Text>
		</Text>
	));
	const handleSubmit = (event) => {
		event.preventDefault();
		const name = new FormData(event.target).get('driver');
		onAddDriver(name);
		event.target.reset();
	};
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
			<form onSubmit={handleSubmit}>
				<Input name="driver" icon={<AddDriverIcon />}>
					Add driver
				</Input>
				<Button arialabel="Add driver" type="submit" icon={<PlusIcon />} />
			</form>
			<Button
				arialabel="Delete session"
				onClick={() => onOpen(true)}
				variant="icon-btn"
				size="sm"
				icon={<CloseIcon />}
			/>
		</>
	);
};
