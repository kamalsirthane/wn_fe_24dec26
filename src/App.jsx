import './App.css'
import Home from "./Home.jsx";
import View from "./View.jsx";
import NavBar from "./NavBar.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {

  return (
    <>
	<BrowserRouter>
		<NavBar/>
		<Routes>
			<Route path="/"		element = { <Home/>	} />
			<Route path="/view"	element = { <View/>	} />
			<Route path="*"		element = { <Home/>	} />
		</Routes>
	</BrowserRouter>
    </>
  )
}

export default App
