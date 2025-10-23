import { useState } from 'react'
import './App.css'
import Popup from './components/Popup'

function App() {

    const [showPopup, setShowPopup] = useState(false)

    const changeVisibility = () => {
        setShowPopup(!showPopup)
    }

    return (
        <div className='app'>
            <button onClick={changeVisibility}>{showPopup ? 'hide' : 'show'}</button>
            {showPopup && <Popup />}
        </div>
    )
}

export default App
