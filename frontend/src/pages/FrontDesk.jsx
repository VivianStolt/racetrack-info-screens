import { SESSIONS } from '../mocks/sessions.js';

function FrontDesk(card) {
	const sessionItems = SESSIONS.map((session) => (
		<li key={session.id}>{card({ session })}</li>
	));
	return <ul>{sessionItems}</ul>;
}

export default FrontDesk;
