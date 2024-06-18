
 import {BrowserRouter} from 'react-router-dom'
 import Router from '@/routers/index'
import AuthRouter from './routers/AuthRouter'

function App() {

  return (
    <>
     <BrowserRouter>
     <AuthRouter>
       <Router/>
     </AuthRouter>
     
     </BrowserRouter>
    </>
  )
}

export default App
