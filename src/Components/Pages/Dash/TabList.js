import React from 'react';
import ListItem from '@material-ui/core/ListItem';
import ListItemIcon from '@material-ui/core/ListItemIcon';
import ListItemText from '@material-ui/core/ListItemText';
import TimelineIcon from '@material-ui/icons/Timeline';
import TwitterIcon from '@material-ui/icons/Twitter';

import WbSunnyIcon from '@material-ui/icons/WbSunny';
import WhatshotIcon from '@material-ui/icons/Whatshot';
import List from '@material-ui/core/List';
//import { useHistory } from 'react-router-dom';

export default function TabList(props) {

  const yearlyHandler = () => {
    props.history.push("/yearly")
  }

  const monthlyHandler = () => {
    props.history.push("/monthly")
  }

  const dailyHandler = () => {
    props.history.push("/daily")
  }

  const tweetHandler = () => {
    props.history.push("/tweets")
  }


  return (
    <List>
      <ListItem button
        onClick={yearlyHandler}
      >
        <ListItemIcon>
          <WbSunnyIcon />
        </ListItemIcon>
        <ListItemText primary="Yearly Trends" />
      </ListItem>
      <ListItem button
        onClick={monthlyHandler}
      >
        <ListItemIcon>
          <TimelineIcon />
        </ListItemIcon>
        <ListItemText primary="Monthly Trends" />
      </ListItem>
      <ListItem button
        onClick={dailyHandler}
      >
        <ListItemIcon>
          <WhatshotIcon />
        </ListItemIcon>
        <ListItemText primary="Daily Trends" />
      </ListItem>
      <ListItem button
        onClick={tweetHandler}
      >
        <ListItemIcon>
          <TwitterIcon />
        </ListItemIcon>
        <ListItemText primary="Random Tweets" />
      </ListItem>
    </List>
  );
};
