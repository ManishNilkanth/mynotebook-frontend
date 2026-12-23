import { Route, Routes } from 'react-router-dom';
import './App.css';
import MyNavbar from './components/MyNavbar';
import About from './components/About';
import Home from './components/Home';
import NoteState from './context/notes/noteState';
import Login from './components/Login';
import Signup from './components/Signup';

function App() {
  return (
    <>
      <NoteState>
        <MyNavbar />
        <div className="container">
          <Routes>
            <Route
              path='/about'
              element={<About />}
            />
            <Route
              path='/'
              element={<Home />}
            />
            <Route
              path='/login'
              element={<Login />}
            />
            <Route
              path='/signup'
              element={<Signup />}
            />
          </Routes>
        </div>
      </NoteState>
    </>
  );
}

export default App;
