
import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import { decrement, increment, incrementByAmount, reset } from './redux/counterSlice'
import { useRef } from 'react'

function App() {
  

  const {count} = useSelector(state=>state.counterReducer)

   const dispatch = useDispatch()

   const inputRef = useRef()

   const handleAmount = ()=>{
    if(inputRef.current.value){
      dispatch(incrementByAmount(+inputRef.current.value))
    }else{
      alert("invalid amount")
    }
   }
  return (
    <>
      
      <div className='d-flex justify-content-center align-items-center border border-2  container p-5 rounded rounded-5 w-75'>
        <div className='d-flex justify-content-center align-items-center flex-column w-50'>
         <h1 className='text-warning '>Counter Component</h1>
         <h1 className=''style={{fontSize:"100px"}}>{count}</h1>
         <div  className='mt-5 d-flex gap-5 mb-3'>
           <button onClick={()=>dispatch(increment())}  className='btn btn-success'>Increment</button>
            <button onClick={()=>dispatch(decrement())}   className='btn btn-danger'>Decrement</button>
             <button onClick={()=>dispatch(reset())}  className='btn btn-warning '>Reset</button>
             
              <h1></h1>
             
         </div>
         <div className='d-flex mt-5 'style={{marginLeft:'-38px'}}>
          <input ref={inputRef} type="text" placeholder='Enther the number Range' className='form-control me-2 ' />
          <button onClick={handleAmount} className='btn btn-primary ms-3'>Increase by Amount</button>
         </div>
        </div>
    </div>
    
    </>
  )
}

export default App
