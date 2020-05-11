import React from 'react';
import ListItem from '@material-ui/core/ListItem';
import ListItemIcon from '@material-ui/core/ListItemIcon';
import ListItemText from '@material-ui/core/ListItemText';
import TimelineIcon from '@material-ui/icons/Timeline';
import TwitterIcon from '@material-ui/icons/Twitter';
import WhatshotIcon from '@material-ui/icons/Whatshot';

import List from '@material-ui/core/List';

function hotHandler(event) {
  console.log('Hot Template')
}

function trendHandler(event) {
  console.log('Trend Template')
}

function tweetHandler(event) {
  console.log('Tweet Template')
}

export const TabList = (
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