import { BrowserRouter, Routes, Route } from "react-router-dom"
import  MainPage from "./pages/mainPage"
import OneProductpage from "./pages/OneProductpage"
import Layout from "./components/Layout"

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route element={<Layout/>}>
        <Route path="/" element={< MainPage/>}/>
        <Route path="/product" element={<OneProductpage/>} />
      </Route>
    </Routes>
    </BrowserRouter>
  )
}

export default App