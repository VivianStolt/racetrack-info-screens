import { useState } from 'react';
import { useNavigate } from 'react-router';
import { getLoginError } from '../config/loginErrors.js';
import { STATIONS } from '../config/stations.js';
import { ArrowRightIcon } from '../icons/ArrowRightIcon.jsx';
import { establishConnection } from '../socket';
import { Button } from './Button.jsx';
import { Input } from './Input.jsx';
import { StationRadio } from './StationRadio.jsx';

export const LoginForm = ({ onLoggedInStation, thisStation = null }) => {
	const [error, setError] = useState('');
	const navigate = useNavigate();
	async function handleSubmit(e) {
		e.preventDefault();

		const form = e.target;
		const formData = new FormData(form);
		const formStation = formData.get('station');
		const formAccessKey = formData.get('accessKey');
		const station = thisStation ?? formStation;

		const response = await fetch('/api/login', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({
				station,
				accessKey: formAccessKey,
			}),
		});

		if (response.status === 200) {
			onLoggedInStation(station);
			navigate(station);

			establishConnection(station);
		}

		setError(getLoginError(response.status));
	}

	return (
		<form onSubmit={handleSubmit}>
			{!thisStation && <StationRadio stations={STATIONS} />}
			<Input type="password" name="accessKey">
				Access Key
			</Input>
			<Button
				arialabel="Log in"
				size="sm"
				variant="icon-btn"
				type="submit"
				icon={<ArrowRightIcon />}
			/>
			{error && <p role="alert">{error}</p>}
		</form>
	);
};
