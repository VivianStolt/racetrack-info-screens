import { useEffect } from 'react';
import { CloseIcon } from '../icons/CloseIcon.jsx';
import { Button } from './Button.jsx';
import { Text } from './Text.jsx';

export const Toast = ({ children, onClose }) => {
	useEffect(() => {
		const timer = setTimeout(onClose, 3000);
		return () => {
			clearTimeout(timer);
		};
	}, [onClose]);
	return (
		<div role="status">
			<Button
				type="button"
				arialabel="Close notification"
				onClick={onClose}
				variant="icon-btn"
				size="sm"
				icon={<CloseIcon />}
			/>
			<Text Tag="p">{children}</Text>
		</div>
	);
};
