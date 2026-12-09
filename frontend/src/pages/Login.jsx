import { useState } from 'react';
import croco from '../assets/Croco-without-text.png';
import { Button } from '../components/Button.jsx';
import { LoginForm } from '../components/LoginForm.jsx';
import { Text } from '../components/Text.jsx';
import { Tile } from '../components/Tile.jsx';
import { LeaderBoardIcon } from '../icons/LeaderBoardIcon.jsx';
import { NextRaceIcon } from '../icons/NextRaceIcon.jsx';
import { RaceCountdownIcon } from '../icons/RaceCountdownIcon.jsx';
import { RaceFlagsIcon } from '../icons/RaceFlagsIcon.jsx';
import './Login.css';

const PUBLIC_DISPLAYS = [
	{ path: '/leader-board', name: 'Leader Board', icon: LeaderBoardIcon },
	{ path: '/next-race', name: 'Next Race', icon: NextRaceIcon },
	{ path: '/race-countdown', name: 'Race Countdown', icon: RaceCountdownIcon },
	{ path: '/race-flags', name: 'Race Flags', icon: RaceFlagsIcon },
];

export const Login = ({ onLoggedInStation }) => {
	const [isPublic, setIsPublic] = useState(false);

	return (
		<main className="login">
			<header className="login__hero">
				<div className="login__image-container">
					<img
						className="login__mascot"
						src={croco}
						alt=""
						width="530"
						height="354"
					/>
				</div>
				<div className="login__text">
					<Text Tag="h1" variant="display">
						{isPublic ? 'Set up a display' : 'Who’s working today'}
					</Text>
					<Text Tag="p" variant="lead" muted>
						{isPublic
							? 'Pick what this screen should show. No access key needed.'
							: 'Select your station and enter its access key below'}
					</Text>
				</div>
			</header>

			<section className="login__panel stack">
				<div className="login__switch">
					<Text Tag="span" bold>
						Displays
					</Text>
					<div className="btn-group">
						<Button
							variant="switch"
							selected={!isPublic}
							onClick={() => setIsPublic(false)}
						>
							Employee
						</Button>
						<Button
							variant="switch"
							selected={isPublic}
							onClick={() => setIsPublic(true)}
						>
							Public
						</Button>
					</div>
				</div>

				<Text Tag="h2" variant="heading">
					{isPublic ? 'Public displays' : 'Employee displays'}
				</Text>

				{isPublic ? (
					<div className="tile-grid">
						{PUBLIC_DISPLAYS.map(({ path, name, icon: Icon }) => (
							<Tile key={path} href={path} variant="outline" size="lg">
								<Icon className="icon--lg" />
								<Text Tag="span" variant="heading">
									{name}
								</Text>
							</Tile>
						))}
					</div>
				) : (
					<LoginForm onLoggedInStation={onLoggedInStation} />
				)}
			</section>
		</main>
	);
};
