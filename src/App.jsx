import "./App.css";
import { Routes, Route } from "react-router-dom";
import { Home } from "./Views/Home";
import { CollectionDetail } from "./Views/CollectionDetail";
import collectionData from "./assets/FunkoData.json"

function App() {

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path=":id" element={<CollectionDetail data={collectionData} />} />
    </Routes>
  )
}

export default App;