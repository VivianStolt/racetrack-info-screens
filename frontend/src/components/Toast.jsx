import { useEffect } from 'react';
import { CloseIcon } from '../icons/CloseIcon.jsx';
import { Button } from './Button.jsx';
import { Text } from './Text.jsx';
import './Dialog.css';

export const Toast = ({ children, onClose }) => {
	useEffect(() => {
		const timer = setTimeout(onClose, 3000);
		return () => {
			clearTimeout(timer);
		};
	}, [onClose]);
	return (
		<div role="status" className="dialog dialog--toast">
			<Text Tag="p" variant="body" bold>
				{children}
			</Text>
			<Button
				type="button"
				arialabel="Close notification"
				onClick={onClose}
				variant="ghost"
				size="sm"
				icon={<CloseIcon />}
			/>
		</div>
	);
};
