import { useRef, useState } from "react";
import { ToastContainer, toast} from "react-toastify";
import axios from "axios";

function Home()
{
	const rName = useRef();
	
	const [name, setName] = useState("");
	const [choice, setChoice] = useState("job");
	const [msg, setMsg] = useState("");
	
	const hName = (event) => { setName(event.target.value); }
	const hChoice = (event) => { setChoice(event.target.value); }

	const save = (event) => {
		event.preventDefault();

		if (name === "")
		{
			toast.error("please enter name");
			setMsg("");
			rName.current.focus();
			return;
		}

		let data = {name, choice};
		let url = "https://wn-be-24dec26.onrender.com/save";
		axios.post(url, data)
		.then(res => {
			setMsg("ok noted");
			setName("");
			setChoice("job");
			rName.current.focus();
		})
		.catch(err =>{
			setMsg("issue " + err);
		});
	}
	
	return(
		<>
			<h1> Home Page </h1>
			<div className="fc">
			<ToastContainer/>
			<form onSubmit={ save }>
				<label> Name </label>
				<br/>
				<input type="text"
					placeholder="Enter Name"
					ref = { rName }
					onChange = { hName }
					value={ name }
				/>
				<br/><br/>
				<label> Select One </label>
				<br/>
				<input type="radio"
					name="choice"
					value="job"
					defaultChecked={ true}
					onChange={ hChoice}
					checked = { choice === "job"}
				/> Job
				<input type="radio"
					name="choice"
					value="ms"
					onChange={ hChoice}
				/> MS
				<input type="radio"
					name="choice"
					value="mba"
					onChange={ hChoice}
				/> MBA		
				<br/><br/>
				<input type="submit"
				/>
			</form>
			</div>
			<h2> { msg } </h2>
		</>
	);
}
export default Home;




