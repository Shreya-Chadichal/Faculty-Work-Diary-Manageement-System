import React,{useState} from 'react';

import axios from 'axios';

function FacultyLeave({user}){

const [date,setDate]=useState('');

const [reason,setReason]=useState('');


const applyLeave=()=>{

if(!user){

alert("User missing");

return;

}
axios.post(

'https://faculty-work-diary-manageement-system.onrender.com/api/leave/apply',

{

faculty_id:user.id,

leave_date:date,

reason:reason

}

)

.then((res)=>{

alert(

"Leave Applied Successfully"

);

})

.catch((err)=>{

console.log(err);

alert(

err.response?.data ||

"Server Error"

)

})

}



return(

<div style={{padding:"30px"}}>

<h1>

Apply Leave

</h1>


<input

type="date"

value={date}

onChange={(e)=>

setDate(
e.target.value
)

}

/>

<br/><br/>


<textarea

rows="6"

cols="50"

placeholder="Reason"

value={reason}

onChange={(e)=>

setReason(
e.target.value
)

}

/>


<br/><br/>


<button
onClick={applyLeave}
>

Apply Leave

</button>

</div>

)

}

export default FacultyLeave;