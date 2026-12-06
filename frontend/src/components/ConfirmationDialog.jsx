import { useEffect, useRef } from 'react';
import { Button } from './Button.jsx';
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
			<Button type="button" onClick={onCancel}>
				Cancel
			</Button>
			<Button type="button" onClick={onConfirm}>
				Confirm
			</Button>
		</dialog>
	);
};
