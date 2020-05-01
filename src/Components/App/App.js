import React from 'react';
import './App.css';
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.css';

import HomePage from '../Pages/Home/HomePage'
import StartPage from '../Pages/Home/StartPage'

function App() {
  return (
    <Router>
      <div className="App">
        <header className="App-body">
          <Switch>
            <Route path="/" exact component={StartPage}/>
          </Switch>
        </header>
      </div>
    </Router>
  )
}

export default App;
