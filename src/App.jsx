import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import State from './hooks/State'
import Effect from './hooks/Effect'
import Context from './hooks/Context'
import Home from './Home'
import LayoutEffect from './hooks/LayoutEffect'
import Ref from './hooks/Ref'
import Callback from './hooks/Callback'
import Memo from './hooks/Memo'
import Reducer from './hooks/Reducer'
import ImperativeHandle from './hooks_2/ImperativeHandle'
import DebugValue from './hooks_2/DebugValue'
import DeferredValue from './hooks_2/DeferredValue'
import Transition from './hooks_2/Transition'
import Id from './hooks_2/Id'
import SyncExternalStore from './hooks_3/SyncExternalStore'
import InsertionEffect from './hooks_3/InsertionEffect'
import Optimistic from './hooks_3/Optimistic'
import FormStatus from './hooks_3/FormStatus'
import FormState from './hooks_3/FormState'
import ActionState from './hooks_3/ActionState'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        {/* Hook 1 */}
        <Route path='/' element={<Home/>}/>
        <Route path='/state' element={<State/>}/>
        <Route path='/effect' element={<Effect/>}/>
        <Route path='/context' element={<Context/>}/>
        <Route path='/layout-effect' element={<LayoutEffect/>}/>
        <Route path='/ref' element={<Ref/>}/>
        <Route path='/callback' element={<Callback/>}/>
        <Route path='/memo' element={<Memo/>}/>
        <Route path='/reducer' element={<Reducer/>}/>

        {/*Hook 2*/}
        <Route path='/imperativeHandle' element={<ImperativeHandle/>}/>
        <Route path='/debugValue' element={<DebugValue/>}/>
        <Route path='/deferredValue' element={<DeferredValue/>}/>
        <Route path='/transition' element={<Transition/>}/>
        <Route path='/id' element={<Id/>}/>

        {/*Hook 3*/}
        <Route path='/syncExternalStore' element={<SyncExternalStore/>}/>
        <Route path='/insertionEffect' element={<InsertionEffect/>}/>
        <Route path='/optimistic' element={<Optimistic/>}/>
        <Route path='/formStatus' element={<FormStatus/>}/>
        <Route path='/formState' element={<FormState/>}/>
        <Route path='/actionState' element={<ActionState/>}/>

      </Routes>
    </BrowserRouter>
  )
}

export default App
