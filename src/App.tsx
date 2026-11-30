import { Routes, Route } from "react-router-dom"
import "./App.css"
import Training from "./components/Training"
import TechnologySelect from "./components/TechnologySelect"

export default function App() {
  return(
    <>
      <Routes>
        <Route path="/" element={<TechnologySelect />}/>
        <Route path="/:technology" element={<Training />}/>
      </Routes>
      
    </>
  )
}

