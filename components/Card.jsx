
import React from 'react';







const date = new Date();
const datName =date.getDate();
const monthName=date.getMonth();
const currntyear=date.getFullYear();



function Card(props){

const {titleText,deseText}=props; 

  return <div className='card'>
       <h3 className='cardTitle'>{titleText}</h3>
        <p className='cardDese'>{deseText}</p>
      <p className='cardFooter'>{datName+"/ " + monthName + "/" + currntyear } </p>
     </div>

}




export default Card;