import { useState } from "react";
import "./App.css";
import { click } from "@testing-library/user-event/dist/cjs/convenience/click.js";

const App = () => {
	const [heading, setHeading] = useState("Magnificient Monkeys");

	const clickHandler = () => {
		setHeading("Radical Rhinos");
	};

	return (
		<>
			<button type="button" onClick={clickHandler}>
				Click Me
			</button>
			<h1>{heading}</h1>
		</>
	);
};

export default App;
