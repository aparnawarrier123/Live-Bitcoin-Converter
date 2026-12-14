import NavBar from "./NavBar";
import{ useState,useEffect }from "react";
import axios from "axios";

function BtcPrice()
{
	const[msg,setMsg]=useState("Fetching Live Rate");
	const[dtMsg,setDtMsg]=useState("");

	const gp=()=>{
		let url="https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=inr";
		
		axios.get(url)
		.then((res)=>{
			let rate=res.data["bitcoin"]["inr"];
			let d=new Date();
			let msg="₹"+rate;
			setMsg(msg);
			setDtMsg("last updated at"+d);
		})
		.catch((err)=>{
			setMsg("issue"+err);
		})
	}
	gp();

	useEffect( ()=>{
		setInterval(gp,30000);
	},[])

	return(
	<>
		<NavBar/>
		<h1>Live BTC price(update every 15 seconds)</h1>
		<h2>{ msg }</h2>
		<h2>{ dtMsg }</h2>
	</>
	)
}
export default BtcPrice;

