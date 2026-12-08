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
import './SessionView.css';
import { ArrowRightIcon } from '../icons/ArrowRightIcon.jsx';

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
		onEditDriver(newName, driverID);
		e.target.reset();
		setEditingDriver(null);
	};

	const driversList = session.drivers.map((driver) => {
		const isEditing = editingDriver === driver.car;
		return (
			<Text key={driver.car} Tag="tr">
				<Text Tag="td" className="driver-table__car">
					<Text Tag="span" className="car-number">
						{driver.car}
					</Text>
				</Text>
				<Text Tag="td" className="driver-table__name">
					{isEditing ? (
						<>
							<Button
								arialabel="Cancel edit"
								onClick={() => setEditingDriver(null)}
								icon={<CloseIcon />}
								variant="ghost"
							/>
							<form
								className="add-driver"
								onSubmit={(e) => handleEditDriver(e, driver.car)}
							>
								<Input
									name="edit-driver"
									className="driver__edit"
									placeholder={driver.name}
									hideLabel
								>
									New name for car {driver.car}
								</Input>
								<Button
									arialabel="Edit driver name"
									type="submit"
									variant="ghost"
									icon={<ArrowRightIcon />}
								/>
							</form>
						</>
					) : (
						<>
							<Button
								arialabel="Edit driver"
								onClick={() => setEditingDriver(driver.car)}
								icon={<PenIcon />}
								variant="ghost"
							/>
							<Text Tag="p" className="driver">
								{driver.name}
							</Text>
						</>
					)}
				</Text>
				<Text Tag="td" className="driver-table__actions">
					<Text Tag="div" className="driver-table__buttons">
						<Button
							type="button"
							arialabel="Remove driver"
							onClick={() => onRemoveDriver(driver.car)}
							icon={<BinIcon />}
							variant="ghost"
						/>
					</Text>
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
		<Text Tag="section" className="session-view" role="tabpanel">
			<Text Tag="div" className="session-view__header">
				<SessionHeader session={session} />
				<Text Tag="div" className="session-view__add-driver">
					<form className="add-driver" onSubmit={handleSubmit}>
						<Input
							name="driver"
							className="add-driver__field"
							placeholder="Add driver"
							hideLabel
							icon={<AddDriverIcon />}
						>
							Add driver
						</Input>
						<Button
							arialabel="Add driver"
							type="submit"
							variant="ghost"
							icon={<PlusIcon />}
						/>
					</form>
					{inputError && (
						<Text Tag="span" className="error-message" role="alert">
							{inputError}
						</Text>
					)}
				</Text>
				<Button
					arialabel="Delete session"
					onClick={() => onOpen(true)}
					variant="ghost"
					icon={<CloseIcon />}
				/>
			</Text>
			<Text Tag="table" className="driver-table">
				<Text Tag="thead">
					<Text Tag="tr">
						<Text Tag="th" className="driver-table__car">
							Car
						</Text>
						<Text Tag="th">Driver name</Text>
						<Text Tag="th" className="driver-table__actions">
							<Text Tag="span" className="visually-hidden">
								Actions
							</Text>
						</Text>
					</Text>
				</Text>
				<Text Tag="tbody">{driversList}</Text>
			</Text>
		</Text>
	);
};
