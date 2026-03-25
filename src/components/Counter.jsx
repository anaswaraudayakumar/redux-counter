import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementByAmount, reset } from '../redux/slice/counterSlice'
import { useRef } from 'react'

function Counter() {
  const {count} =useSelector(state=>state.counterReducer)
  const dispatch =useDispatch()
  const inputRef =useRef()

  const handleIncrement =()=>{
    const amount =inputRef.current.value
    if(amount){
      dispatch(incrementByAmount(+amount))
      inputRef.current.value=""
    }else{
      alert("Enter valid amount")
    }
  }
    return (
        <div className=" bg-dark container-fluid vh-100 justify-content-center align-items-center">
      <div className=" d-flex bg-dark align-items-center justify-content-center text-white p-4 text-center">
        
      <div className=' border rounded p-3 m-10 align-items-center  justify-content-center flex-column'>
          {/* Counter Value */}
          <h1 style={{ fontSize: "80px" }}>{count}</h1>
  
          {/* Buttons */}
          <div width={{width:'600px'}} className="d-flex justify-content-center gap-3 my-3">
            <button onClick={()=>dispatch(decrement())} className="btn btn-warning" >
              Decrement
            </button>
  
            <button onClick={()=>dispatch(reset())} className="btn btn-danger" >
              Reset
            </button>
  
            <button onClick={()=>dispatch(increment())} className="btn btn-success" >
              Increment
            </button>
          </div>
  
          {/* Input + Increment by Amount */}
          <div className="d-flex justify-content-center gap-3 mb-3 mt-3">
            <input ref={inputRef}
              type="text"
              className="form-control w-50"
              placeholder="Enter the amount to be incremented!!!"
              
            />
  
            <button onClick={handleIncrement} className="btn btn-primary" >
              Increment by Amount
            </button>
          </div>
      </div>

      </div>
    </div>
    )
}

export default Counter