import React, { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import Alert from './components/Alert';
import About from './components/About';
import {
  BrowserRouter as Router,
  Switch,
  Route
} from "react-router-dom";

function App() {
  const [mode, setMode] = useState('light');
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type
    });
    setTimeout(() => {
      setAlert(null);
    }, 1000);
  };

  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = '#1f2339';
      document.body.style.color = 'white';
      showAlert('Dark mode has been enabled', 'success');
    } else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
      document.body.style.color = 'black';
      showAlert('Light mode has been enabled', 'success');
    }
  };

  const changeTheme = (color) => {
    document.body.style.backgroundColor = color;
    showAlert(`Theme has been enabled`, 'success');
  };

  return (
    <Router>
      <Navbar title="TextUtils" changeTheme={changeTheme} toggleMode={toggleMode} mode={mode} />
      <Alert alert={alert} />
      <div className="container my-3">
        <Switch>
          {/* Home route (exact path to avoid conflicts) */}
          <Route exact path="/">
            <TextForm heading="Enter the text to analyze below." />
          </Route>
          {/* About route */}
          <Route exact path="/about" >
            <About mode={mode} />
          </Route>
        </Switch>
      </div>
    </Router>
  );
}

export default App;
