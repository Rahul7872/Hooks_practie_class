import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
// import Increment from './hooks/useState/increament'
// import UseStateColorPick from './hooks/useState/UseStateControl'

// import CountryCapital from './hooks/useState/countryCapital'

// import LightBulb from './hooks/useState/OnOffLight'
//  import ColorSelector from './hooks/useState/colorChange'
//  import SimplePopup from './hooks/useState/popUp'

// import ToDoList from './hooks/useState/toDoList'
import Faq from './hooks/useState/faq'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <Increment/> */}
      {/* <UseStateColorPick/> */}

       {/* <CountryCapital/> */}
        {/* <LightBulb/> */}

        {/* <ColorSelector/>  */}
        {/* <SimplePopup/> */}

        {/* <ToDoList/> */}
       <Faq/>
    </>
  )
}

export default App
