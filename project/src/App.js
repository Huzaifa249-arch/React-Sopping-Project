import './App.css';
import Navbar from './Navbar/Navbar';
import Landing from './Landing/Landing';
import Link from './Link/Link';
import { BrowserRouter } from 'react-router-dom';
import { StoreProvider } from "./storeContext/storeContext";

function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <Navbar />
        <Landing/>
        <Link />
      </BrowserRouter>
    </StoreProvider>
  );
}

export default App;
