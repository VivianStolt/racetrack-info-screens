const SessionCard = ({ session }) => {
	return (
		<>
			<h3>{session.name}</h3>
			<p>{session.drivers.length}/8</p>
		</>
	);
};

export default SessionCard;
