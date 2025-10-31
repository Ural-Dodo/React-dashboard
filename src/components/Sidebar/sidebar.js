import React from 'react'
import './sidebar.css'
import Profile from '../Profile/profile'
import Avatar from 'C:/Users/shaku/Desktop/dash/my-app/src/components/img/Avatar.jpg' 
import ThemeToggle from '../ThemeToggle/themeToggle'



const Sidebar = ({checkAdmin, isDark, toggleTheme}) => {

const handleLogout = () => {
        window.location.href = '/login';
    };

    return (
        <div className= "sidebar">
            <Profile 
            className = "profile" 
            image = {Avatar} 
            checkAdmin={checkAdmin} 
            isDark={isDark} 
            toggleTheme={toggleTheme} 
            />
            
            <div className='sidebar-nav'>
                <div>Профиль</div>
                <div>Аналитика</div>
                <div>Заказы</div>
                <div>Клиенты</div>
                <div>Товары</div>
                <button className="logout-btn" onClick = {handleLogout}>Выйти</button>
            </div>
        </div>

    )
}

export default Sidebar;