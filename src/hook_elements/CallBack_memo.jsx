import React, { memo } from 'react'

const CallBack_memo = ({onIncrease}) => {

    console.log('Child re-render');

  return (
    <div>
      <p>Content</p>

      <button className="btn btn-dark mb-4" onClick={onIncrease}>Increase count</button>
    </div>
  )
}

export default memo(CallBack_memo)
