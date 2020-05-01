import React from 'react';
import './App.css';
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.css';
import Dashboard from '../Pages/Dash/Dashboard';
import StartPage from '../Pages/Home/StartPage';

function App() {
  return (
    <Router>
      <div className="App">
        <Switch>
          <Route path="/" exact component={Dashboard} />
          <Route path="/about" exact component={StartPage} />
        </Switch>
      </div>
    </Router>
  )
}

export default App;