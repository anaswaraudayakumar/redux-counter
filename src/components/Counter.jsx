import React from 'react'

function Counter() {
    return (
        <div className=" bg-dark container-fluid vh-100 justify-content-center align-items-center">
      <div className="card bg-dark text-white p-4 text-center">
        
        {/* Counter Value */}
        <h1 style={{ fontSize: "80px" }}>0</h1>

        {/* Buttons */}
        <div className="d-flex justify-content-center gap-3 my-3">
          <button className="btn btn-warning" >
            Decrement
          </button>

          <button className="btn btn-danger" >
            Reset
          </button>

          <button className="btn btn-success" >
            Increment
          </button>
        </div>

        {/* Input + Increment by Amount */}
        <div className="d-flex justify-content-center gap-3 mt-3">
          <input
            type="number"
            className="form-control w-50"
            placeholder="Enter the amount to be incremented!!!"
            
          />

          <button className="btn btn-primary" >
            Increment by Amount
          </button>
        </div>

      </div>
    </div>
    )
}

export default Counter