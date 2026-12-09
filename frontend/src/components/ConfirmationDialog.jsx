import { useEffect, useRef } from 'react';
import { Button } from './Button.jsx';
import { Text } from './Text.jsx';
import './Dialog.css';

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
		<dialog ref={dialogRef} className="dialog" onCancel={onCancel}>
			<Text Tag="h3" variant="title">
				{question}
			</Text>
			<Text Tag="p" variant="body">
				{description}
			</Text>
			<div className="dialog__actions">
				<Button type="button" variant="secondary" size="sm" onClick={onCancel}>
					Cancel
				</Button>
				<Button type="button" size="sm" onClick={onConfirm}>
					Confirm
				</Button>
			</div>
		</dialog>
	);
};
