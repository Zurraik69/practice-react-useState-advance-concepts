// import React, { useState } from 'react'

// const App = () => {

//   const [num, setnum] = useState(10)

//   const btnClicked = () => {
//     setnum(20)
//   }


//   return (
//     <div>
//       <h1>{num}</h1>
//       <button onClick={btnClicked}>Click</button>
//     </div>
//   )
// }

// export default App


// ab object ke sath kaise use karte hai useState ko 

// iske do methid hai 1) destructuring

// import React, { useState } from 'react'

// const App = () => {

//   const [num, setnum] = useState({user:"Sudhanshu", age:28})

//   const btnClicked =()=> {
//     const newNum = {...num}
//     newNum.user = "Zurraik"
//     newNum.age = 23
//     setnum(newNum)
//   }
//   return (
//     <div>
//       <h1>{num.user},{num.age}</h1>
//       <button onClick={btnClicked}>Click</button>
//     </div>
//   )
// }

// export default App

// ab hum useState me array ke sath kaise ddeal karte hai 

// import React, { useState } from 'react'

// const App = () => {
//   const [num, setnum] = useState([10,20,30,40])

//   const btnClicked = ()=> {
//     const newNum = [...num]
//     newNum.push(99)
//     setnum(newNum)
//   }
  
//   return (
//     <div>
//       <h1>{num}</h1>
//       <button onClick={btnClicked}>Click</button>
//     </div>
//   )
// }

// export default App

// Ab dusra tarika dekhte hai ki useState ko kaise use karte hai array and object me 

import React, { useState } from 'react'

const App = () => {

  const [num, setnum] = useState({user:"Subham", age:26})

  const btnClicked = ()=> {
    setnum(prev=>({...prev, user:"Zurraik", age:23}))
  }

  return (
    <div>
      <h1>{num.user}, {num.age}</h1>
      <button onClick={btnClicked}>Click</button>
    </div>
  )
}

export default App