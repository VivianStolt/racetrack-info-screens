import { useState } from 'react';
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
	inputError,
}) => {
	const [editingDriver, setEditingDriver] = useState(null);
	const handleEditDriver = (e, driverID) => {
		e.preventDefault();
		const newName = new FormData(e.target).get('edit-driver');
		onEditDriver(driverID, newName);
		e.target.reset();
		setEditingDriver(null);
	};

	const driversList = session.drivers.map((driver) => {
		const isEditing = editingDriver === driver.car;
		return (
			<Text key={driver.car} Tag="tr">
				<Text Tag="td">{driver.car}</Text>
				<Text Tag="td">
					{isEditing ? (
						<>
							<form onSubmit={(e) => handleEditDriver(e, driver.car)}>
								<Input name="edit-driver" />
							</form>
							<Button
								arialabel="Cancel edit"
								onClick={() => setEditingDriver(null)}
								icon={<CloseIcon />}
							/>
						</>
					) : (
						<>
							{driver.name}
							<Button
								arialabel="Edit driver"
								onClick={() => setEditingDriver(driver.car)}
								icon={<PenIcon />}
							/>
						</>
					)}
				</Text>
				<Text Tag="td">
					<Button
						type="button"
						arialabel="Remove driver"
						onClick={() => onRemoveDriver(driver.car)}
						icon={<BinIcon />}
					/>
				</Text>
			</Text>
		);
	});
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
			<span>{inputError}</span>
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
