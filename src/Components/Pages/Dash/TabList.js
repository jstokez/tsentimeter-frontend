import React from 'react';
import ListItem from '@material-ui/core/ListItem';
import ListItemIcon from '@material-ui/core/ListItemIcon';
import ListItemText from '@material-ui/core/ListItemText';
import TimelineIcon from '@material-ui/icons/Timeline';
import TwitterIcon from '@material-ui/icons/Twitter';

import WbSunnyIcon from '@material-ui/icons/WbSunny';
import WhatshotIcon from '@material-ui/icons/Whatshot';
import List from '@material-ui/core/List';

export default function TabList(props) {

  const yearlyHandler = () => {
    props.history.push("/yearly")
    props.setCurPage("yearly");
    props.setCurTitle("Yearly Trends by Month")
  }

  const monthlyHandler = () => {
    props.history.push("/monthly")
    props.setCurPage("monthly");
    props.setCurTitle("Monthly Trends by Day")
  }

  const dailyHandler = () => {
    props.history.push("/daily")
    props.setCurPage("daily");
    props.setCurTitle("Daily Trends by Hour")
  }

  const tweetHandler = () => {
    props.history.push("/tweets")
    props.setCurPage("tweets");
    props.setCurTitle("Random Tweets")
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
