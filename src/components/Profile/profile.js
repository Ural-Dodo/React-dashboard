import React, {useState} from 'react';
import ThemeToggle from '../ThemeToggle/themeToggle';
import './profile.css';

const Profile = ({image,checkAdmin,isDark,toggleTheme}) => {

    return (
        <div className = "profile">
            <div1>
            <img className = "avatar" src = {image} onClick = {checkAdmin}/>
            <ThemeToggle isDark={isDark} toggleTheme={toggleTheme}/>
            </div1>
                <div className = "user-inf">
                    <div className = "name-sur">
                        <h2 className = "name">Ural</h2>
                        <h2 className = "surname">Shakurov</h2>
                    </div>
                    <div className ="post">Developer</div>
                </div>
            </div>
    )
}

export default Profile;