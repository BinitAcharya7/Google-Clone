import React from 'react'
import '../Home.css'
import { Link } from 'react-router-dom'
import AppsIcon from '@mui/icons-material/Apps';
import { Avatar } from '@mui/material';
import SearchBar from '../components/SearchBar';

export default function Home() {
  return (
    <div className = "home">
    <div className="home__header">
        <div className="home__headerLeft">
            <Link to = "/about">About</Link>
            <Link to = "/store">Store</Link>
        </div>
        <div className="home__headerRight">
            <Link to="/images">Images</Link>
            <Link to="/gmail">Gmail</Link>
            <AppsIcon />
            <Avatar />
        </div>
    </div>

    <div className="home__body">
        <img src="https://1000logos.net/wp-content/uploads/2021/05/Google-logo.png" className = "logo" alt="Google logo" />
        <div className="home__inputContainer">
        <SearchBar  />
        </div>
    </div>
    </div>
  )
}
