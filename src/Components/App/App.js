import React from 'react';
import './App.css';
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.css';
import Dashboard from '../Pages/Dash/Dashboard';
import StartPage from '../Pages/Home/StartPage';
import Monthly from '../Pages/Tabs/Monthly';
import Daily from '../Pages/Tabs/Daily';
import Tweets from '../Pages/Tabs/Tweets';
import Yearly from '../Pages/Tabs/Yearly';

function App() {
  return (
    <Router>
      <div className="App">
        <Switch>
          <Route path="/" exact component={Dashboard} />
          <Route path="/about" exact component={StartPage} />
          <Route path="/monthly" exact component={Monthly} />
          <Route path="/daily" exact component={Daily} />
          <Route path="/yearly" exact component={Yearly} />
          <Route path="/tweets" exact component={Tweets} />
        </Switch>
      </div>
    </Router>
  )
}

export default App;