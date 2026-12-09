import { LoginForm } from './LoginForm.jsx';
import { Text } from './Text.jsx';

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
		<div className="dialog">
			<Text Tag="p" muted bold>
				{thisStation.slice(1)}
			</Text>
			<LoginForm
				onLoggedInStation={onLoggedInStation}
				thisStation={thisStation}
			/>
		</div>
	);
};
