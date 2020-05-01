import React from 'react';
import './App.css';
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.css';
import StartPage from '../Pages/Home/StartPage';
import Dashboard from '../Pages/Dash/Dashboard';

function App() {
  return (
   // <Router>
      <div className="App">
        <Dashboard />
        <header className="App-body">
          {/* <Switch>
            <Route path="/" exact component={StartPage}/>
          </Switch> */}
        </header>
      </div>
    // </Router>
  )
}

export default App;