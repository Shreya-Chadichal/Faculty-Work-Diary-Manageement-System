import React from 'react';

import axios from 'axios';


function LeaveApproval(){


const approve=(id)=>{

axios.put(

`http://localhost:5000/api/leave/approve/${id}`

)

.then(()=>{

alert("Leave Approved")

})

.catch(()=>{

alert("Error")

})

}



const reject=(id)=>{

axios.put(

`http://localhost:5000/api/leave/reject/${id}`

)

.then(()=>{

alert("Leave Rejected")

})

.catch(()=>{

alert("Error")

})

}


return(

<div style={{padding:"30px"}}>

<h2>Leave Approval</h2>

<p>

Request ID : 1

</p>


<button
onClick={()=>approve(1)}
>

Approve

</button>


<button
style={{
marginLeft:"10px"
}}
onClick={()=>reject(1)}
>

Reject

</button>

</div>

)

}

export default LeaveApproval;