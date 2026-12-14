import './App.css'
import BtcPrice from "./BtcPrice";
import About from "./About";
import{ BrowserRouter,Routes,Route }from "react-router-dom";

function App() {

  return (
    <>
      <BrowserRouter>
		<Routes>
			<Route path="/"  element={<BtcPrice/> }/>
			<Route path="/about" element={<About/>}/>
		</Routes>
      </BrowserRouter>
   </>
  )
}

export default App
