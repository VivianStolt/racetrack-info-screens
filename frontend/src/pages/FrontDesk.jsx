import SessionCard from '../components/SessionCard.jsx';
import { SESSIONS } from '../mocks/sessions.js';

function FrontDesk() {
	const sessionItems = SESSIONS.map((session) => (
		<li key={session.id}>{SessionCard({ session })}</li>
	));
	return <ul>{sessionItems}</ul>;
}

export default FrontDesk;
