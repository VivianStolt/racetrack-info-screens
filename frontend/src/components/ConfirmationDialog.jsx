import { useEffect, useRef } from 'react';
import { Text } from './Text.jsx';

export const ConfirmationDialog = ({
	isOpen,
	question,
	description,
	onConfirm,
	onCancel,
}) => {
	const dialogRef = useRef(null);
	useEffect(() => {
		const dialog = dialogRef.current;
		if (isOpen && !dialog.open) dialog.showModal();
		if (!isOpen && dialog.open) dialog.close();
	}, [isOpen]);
	return (
		<dialog ref={dialogRef} onCancel={onCancel}>
			<Text Tag="h3">{question}</Text>
			<Text Tag="p">{description}</Text>
			<button type="button" onClick={onCancel}>
				Cancel
			</button>
			<button type="button" onClick={onConfirm}>
				Confirm
			</button>
		</dialog>
	);
};
