import React, { memo, useRef } from 'react'

function Count() {
    const renderCount=useRef(0)
  return (
    <div>
      <p>This is Child Component</p>
<span>{renderCount.current++}</span>
    </div>
  )
}

export default memo(Count)
