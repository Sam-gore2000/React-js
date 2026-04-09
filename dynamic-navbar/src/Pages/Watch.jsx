import React, { useState } from 'react'

function Watch() {
    let [time,setTime]=useState(0)
    let updateTime=()=>{
          let date=new Date()
          let update=date.toLocaleTimeString();
          setTime(update)
    }
    setInterval(updateTime,1000)

  return (
    <div>
      <div className="watch">
        <h2>{time}</h2>
      </div>
    </div>
  )
}

export default Watch
