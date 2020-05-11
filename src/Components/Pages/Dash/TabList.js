import React from 'react';
import ListItem from '@material-ui/core/ListItem';
import ListItemIcon from '@material-ui/core/ListItemIcon';
import ListItemText from '@material-ui/core/ListItemText';
import TimelineIcon from '@material-ui/icons/Timeline';
import TwitterIcon from '@material-ui/icons/Twitter';
import WhatshotIcon from '@material-ui/icons/Whatshot';
import List from '@material-ui/core/List';
//import { useHistory } from 'react-router-dom';

export default function TabList(props) {
  
  const hotHandler = () => {
    props.history.push("/about")
  }

  const trendHandler = () => {
    props.history.push("/about")
  }

  const tweetHandler = () => {
    props.history.push("/about")
  }


  return (
  <List>
    <ListItem button
      onClick = {hotHandler}
    >
      <ListItemIcon>
        <WhatshotIcon />
      </ListItemIcon>
      <ListItemText primary="Hot Topics" />
    </ListItem>
    <ListItem button
      onClick = {trendHandler}
    >
      <ListItemIcon>
        <TimelineIcon />
      </ListItemIcon>
      <ListItemText primary="Trends Over Time" />
    </ListItem>
    <ListItem button
      onClick = {tweetHandler}
    >
      <ListItemIcon>
        <TwitterIcon />
      </ListItemIcon>
      <ListItemText primary="Real Tweets" />
    </ListItem>
  </List>
);
  };
