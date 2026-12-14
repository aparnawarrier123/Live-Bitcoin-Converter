import { Link } from "react-router-dom";

function NavBar()
{
	return(
	<>
		<div className="nav">
			<Link to="/">BtcPrice</Link>
			<Link to="/about">About</Link>
		</div>
	</>
	);
}
export default NavBar;