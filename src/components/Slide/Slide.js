import React, {useState} from 'react';
import './Slide.css';

function Slide(props) {
	const [showButton, setShowButton] = useState(false);


	return (
		<div
			className={props?.className}
			onMouseOver={() => setShowButton(true)}
			onMouseOut={() => setShowButton(false)}
		>
			<img src={props.lienImage} alt={props.nom}/>
			{showButton && (
				<div className="overlay-button">
					<button onClick={() => window.location.href = props.lienPage}>{props.nom}</button>
				</div>
			)}
		</div>
	);
}

export default Slide;
