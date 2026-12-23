import './tableCard.css'
import { useNavigate } from 'react-router-dom'
const TableCard=({number})=>{
    const navigate=useNavigate()

    return(
        <>
        <div className='main' onClick={()=>
          navigate('/quiz', { state: number  })
            }>
            <p>Table of {number}</p>
        </div>
        
        
        </>
    )
}

export default TableCard