
import Main from "./pages/main"
import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Inbox from "./pages/Inbox"
import Reports from "./pages/Reports"
import Workspaces from "./pages/Workspaces"
import Accounts from "./pages/accounts/Accounts"
import Chat from "./components/Chat"
import Reports1 from "./pages/Reports1"
import Expenses from "./pages/Expenses"
import Chats from "./pages/Chats"
import Profile from './pages/accounts/pages/Profile'
import Wallet from './pages/accounts/pages/Wallet'
import Expenserules from './pages/accounts/pages/Expenserules'
import Prefrences from './pages/accounts/pages/Prefrences'
import Security from './pages/accounts/pages/Security'
import Homepage from "./pages/mainpage/Homepage/Homepage"
function App() {


  return (
    <>
      <Routes>
        <Route path='/' element={<Homepage/>} />

        <Route path='/expensify' element={<Main />} >

          <Route path='home' element={<Home />} />
          <Route path='Inbox' element={<Inbox />} >
            <Route path="chat" element={<Chat />} />
          </Route>
          <Route path='Reports' element={<Reports />} >
            <Route path="Reports1" element={<Reports1 />} />
            <Route path="Expenses" element={<Expenses />} />
            <Route path="Chats" element={<Chats />} />
          </Route>
          <Route path='Workspaces' element={<Workspaces />} />
          <Route path='Accounts' element={<Accounts />} >

            <Route path='Profile' element={<Profile />} ></Route>
            <Route path='Wallet' element={<Wallet />} ></Route>
            <Route path='Expense rules' element={<Expenserules />} ></Route>
            <Route path='Prefrences' element={<Prefrences />} ></Route>
            <Route path='Security' element={<Security />} ></Route>
          </Route>
        </Route>
      </Routes>
      
    </>
  )
}

export default App
