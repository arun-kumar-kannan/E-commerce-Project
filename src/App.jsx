import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HomePages } from "./pages/HomePages";
import "./App.css";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePages />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
