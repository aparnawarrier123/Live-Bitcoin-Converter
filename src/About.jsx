import NavBar from"./NavBar";

function About()
{

	return(
	<>
		<NavBar/>
		<h1>About Us</h1>
		<h2>Welcome to BTC Price Tracker!</h2>

		<p>
			This website helps users check the latest Bitcoin price in Indian Rupees (INR).
		</p>
		<h2>Our Features</h2>

		<ul>
			<li>Live Bitcoin Price</li>
			<li>Automatic Price Updates</li>
			<li>Displays Last Updates Date and Time</li>
		</ul>

		<h2>Tehnology Used</h2>

		<ul>
			<li>React</li>
			<li>JavaScript</li>
			<li>Axios</li>
			<li>CSS</li>
			<li>CoinGecko API</li>
		</ul>

		<h2>Our Purpose</h2>
		<p>
			Our purpose is to make checking Bitcoin prices simple,quick and convenient</p>
		<h3>Thank You for Visiting!</h3>
	</>
	);
}

export default About;