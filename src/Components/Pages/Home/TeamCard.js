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
        width: 200,
        marginBottom:"5%"
    },
    gridItemStyle: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
    },
    icons: {
        maxWidth: "30px",
        maxHeight: "30px",
        margin: "1%"
    },
    avatarStyle: {
        width: "150px",
        height: "150px",
        marginBottom: "3%"
    },
}));

function TeamCard (props) {

    const classes = useStyles();
    const info = props.info

    var name = Object.keys(info)[0]; 
    console.log(name)

    return (

        <Grid container style={{margin: "1.5%"}} xs>
            <Grid className={classes.gridItemStyle} item xs={12}>
                <Avatar src={info[name][3]} className={classes.avatarStyle}></Avatar>
            </Grid>
            <Grid className={classes.gridItemStyle} item xs={12}>
                <h5>{Object.keys(info)[0]}</h5>
            </Grid>  
            <Grid className={classes.gridItemStyle} item xs={12}>
                { info[name][0] ? <SocialIcon className={classes.icons} url={info[name][0]}/>  : <div></div>  }
                { info[name][1] ? <SocialIcon className={classes.icons} url={info[name][1]}/>  : <div></div>  }
                { info[name][2] ? <SocialIcon className={classes.icons} url={info[name][2]} /> : <div></div> }
            </Grid>  
        </Grid>

    )
}

export default TeamCard;
