import Avatar from '@material-ui/core/Avatar';
import React, { useState, useEffect } from 'react';
import { makeStyles } from '@material-ui/core/styles';

import Card from '@material-ui/core/Card';
import CardActionArea from '@material-ui/core/CardActionArea';
import CardActions from '@material-ui/core/CardActions';
import CardContent from '@material-ui/core/CardContent';
import CardMedia from '@material-ui/core/CardMedia';
import Button from '@material-ui/core/Button';
import Typography from '@material-ui/core/Typography';

import { SocialIcon } from 'react-social-icons';
import { Grid, Container } from '@material-ui/core';

const useStyles = makeStyles((theme) => ({
    media: {
        height: 200,
      },
    card: {
        width: 345,
        margin: "8%"
    },
    gridItemStyle: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
    },
    icons: {
        maxWidth: "30px",
        maxHeight: "30px",
    }
}));

function TeamCard (props) {

    const classes = useStyles();
    const info = props.info

    var name = Object.keys(info)[0]; 
    console.log(name)

    return (
        <Grid className={classes.gridItemStyle} xs item>
            <Card className={classes.card}>
                <CardActionArea>
                    <CardMedia
                    className={classes.media}
                    image={info[name][3]}
                    title="Contemplative Reptile"
                    />
                    <CardContent>
                    <Typography gutterBottom variant="h5" component="h2">
                    {Object.keys(info)[0]}
                    </Typography>
                    <Typography variant="body2" color="textSecondary" component="p">
                    
                    </Typography>
                    </CardContent>
                </CardActionArea>
                <CardActions style={{display: "flex", justifyContent:"center"}}>
                    <SocialIcon className={classes.icons} url={info[name][0]} />
                    <SocialIcon className={classes.icons} url={info[name][1]} />
                    <SocialIcon className={classes.icons} url={info[name][2]} />
                </CardActions>
            </Card>
        </Grid>

    )
}

export default TeamCard;
