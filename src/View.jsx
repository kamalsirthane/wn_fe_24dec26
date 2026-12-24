import { useState, useEffect } from "react";
import { ToastContainer, toast} from "react-toastify";
import axios from "axios";

function View()
{
	const [info , setInfo] = useState([]);

	const show = () => {
		let url = "https://wn-be-24dec26.onrender.com/view";
		axios.get(url)
		.then(res => {
			setInfo(res.data);
		})
		.catch(err => {
			toast.error("fetch issue " + err);
		});		

	}

	useEffect( () => {
		show();
	}, []);

	return(
		<>
			<h1> View Page </h1>
		<table border={3}>
			<thead>
				<tr>
					<th>  Name </th>
					<th>  Choice </th>
				</tr>
			</thead>
			<tbody>
					{info.map((s) => (
						<tr>
							<td>{s.name}</td>
							<td>{s.choice}</td>
						</tr>
					))}
				</tbody>

		</table>
		</>
	);
}
export default View;










