import Mainpage from "./pages/Mainpage";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Nextpage from "./pages/Nextpage";

function App() {
  return (
    <Router>
        <Routes>
          <Route path="/" element={<Mainpage />} />
          <Route path="/Nextpage" element={<Nextpage />} />  
        </Routes>
    </Router>


  )
}

export default App;