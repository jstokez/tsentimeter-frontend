import React from 'react';
import './App.css';
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.css';
import Dashboard from '../Pages/Dash/Dashboard';
import AboutPage from '../Pages/Home/AboutPage';
import Monthly from '../Pages/Tabs/Monthly';
import Yearly from '../Pages/Tabs/Yearly';

function App() {
  return (
    <Router>
      <div className="App">
        <Switch>
          <Route path="/" exact component={Dashboard} />
          <Route path="/about" exact component={AboutPage} />
          <Route path="/monthly" exact component={Dashboard}  />
          <Route path="/daily" exact component={Dashboard} />
          <Route path="/yearly" exact component={Dashboard} />
          <Route path="/tweets" exact component={Dashboard} />
        </Switch>
      </div>
    </Router>
  )
}

export default App;