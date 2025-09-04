import React, { useActionState } from 'react'
import Header from '../hook_elements/Header'

const ActionState = () => {

  const actionFunction = async (pre, formData) => {
    await new Promise((r)=>setTimeout(r,1000));
    
    {/* Tương đương với set State */}
    return formData.get("name");
  }

  const [name, formAction, pending] = useActionState(actionFunction, "");
  return (
    <div>
      <Header/>
      <div className='container mt-5'>
        <p>Dùng để quản lý state ( pending - action handler )</p>
        <h4>Use Action State</h4>
        <br />
        <form action={formAction}>
          <input type="text" name='name' />
          <button type="submit" className='btn btn-secondary' disabled={pending}>{pending ? "Updating..." : "Update name"}</button>
        </form>
        <div>Name: {name}</div>
      </div>
    </div>
  )
}

export default ActionState
