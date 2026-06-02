import React from "react";
import { clearMyInterval, setMyInterval, restartMyInterval } from "../main";
const SecondsCounter = (props) => {

	// Digits
	const digits = String(props.seconds).padStart(6, "0").split("");

	return (
		<div className="counter">
			<div className="counter-elements">
				<i className="fa-regular fa-clock"></i>
				{digits.map((digit, index) => {
					return <span className="number" key={index}>{digit}</span>
				})}
			</div>
			<div className="buttons">
				<button className="button" onClick={clearMyInterval}>Stop</button>
				<button className="button" onClick={setMyInterval}>Start</button>
				<button className="button" onClick={restartMyInterval}>Restart</button>
			</div>
		</div>
	);
};

export default SecondsCounter;