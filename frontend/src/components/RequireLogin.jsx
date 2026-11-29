import { LoginForm } from './LoginForm.jsx';

export const RequireLogin = ({
	loggedInStation,
	thisStation,
	onLoggedInStation,
	children,
}) => {
	const loggedIn = loggedInStation === thisStation;
	return loggedIn ? (
		children
	) : (
		<LoginForm
			onLoggedInStation={onLoggedInStation}
			thisStation={thisStation}
		/>
	);
};
