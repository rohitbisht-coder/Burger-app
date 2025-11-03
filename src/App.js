import {BrowserRouter as Router,Routes,Route} from 'react-router-dom';
import { Home } from './pages/home/Home';
import LandingPage from './pages/landingPage/LandingPage';
function App() {
  return (
    <Router>
<Routes>
<Route path="/" element={<LandingPage/>}/>
  <Route path='/home' element={<Home/>}/>
</Routes>
    </Router>
  );
}

export default App;
