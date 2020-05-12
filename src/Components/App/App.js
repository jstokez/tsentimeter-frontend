import React from 'react';
import './App.css';
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.css';
import Dashboard from '../Pages/Dash/Dashboard';
import StartPage from '../Pages/Home/StartPage';
import Trends from '../Pages/Tabs/Trends';
import Tweets from '../Pages/Tabs/Tweets';
import Hot from '../Pages/Tabs/Hot';

function App() {
  return (
    <Router>
      <div className="App">
        <Switch>
          <Route path="/" exact component={Dashboard} />
          <Route path="/about" exact component={StartPage} />
          <Route path="/trends" exact component={Trends} />
          <Route path="/hot" exact component={Hot} />
          <Route path="/tweets" exact component={Tweets} />
        </Switch>
      </div>
    </Router>
  )
}

export default App;