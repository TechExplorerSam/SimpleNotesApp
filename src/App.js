import Sidebar from "./Sidebar";
import './App.css';
import NoteGroup from "./NoteGroup";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Home";

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Sidebar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/:groupName" element={<NoteGroup />} />
        </Routes>
      </div>
    </BrowserRouter> 
  );
}

export default App;
