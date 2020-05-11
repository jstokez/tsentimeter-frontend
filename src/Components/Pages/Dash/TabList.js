import React from 'react';
import ListItem from '@material-ui/core/ListItem';
import ListItemIcon from '@material-ui/core/ListItemIcon';
import ListItemText from '@material-ui/core/ListItemText';
import TimelineIcon from '@material-ui/icons/Timeline';
import TwitterIcon from '@material-ui/icons/Twitter';
import WhatshotIcon from '@material-ui/icons/Whatshot';

import List from '@material-ui/core/List';

export const TabList = (
  <List>
    <ListItem button>
      <ListItemIcon>
        <WhatshotIcon />
      </ListItemIcon>
      <ListItemText primary="Hot Topics" />
    </ListItem>
    <ListItem button>
      <ListItemIcon>
        <TimelineIcon />
      </ListItemIcon>
      <ListItemText primary="Trends Over Time" />
    </ListItem>
    <ListItem button>
      <ListItemIcon>
        <TwitterIcon />
      </ListItemIcon>
      <ListItemText primary="Real Tweets" />
    </ListItem>
  </List>
);