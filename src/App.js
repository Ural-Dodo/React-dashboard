import React, {useState, useEffect} from "react";
import Sidebar from "./components/Sidebar/sidebar";
import Indicators from './components/Indicators/indicators';
import Widgets from "./components/Widgets/widgets";
import './App.css'

const App = () => {

    useEffect(() => {
        const login = "Админ";
        const password = "1234";
        const log = prompt('Логин "Админ":', "");
        const pass = prompt('Пароль "1234":', "");
        
        if(log === login && pass === password) {
            setIsAdmin(true);
        }
    }, []);
    
    const [isAdmin, setIsAdmin] = useState(false);
    const checkAdmin = () => {
        const isConfirmed = window.confirm("Режим администратора ВКЛ/ВЫКЛ");
        setIsAdmin(isConfirmed);
        return isConfirmed;
    };

    let dark = 'dark';
    const [isDark, setIsDark] = useState(false);
    const toggleTheme = () => {
        setIsDark(!isDark);
        document.body.classList.toggle(dark);
    };

    return (
        <div className='App'>
            <Sidebar 
                isAdmin={isAdmin} 
                checkAdmin={checkAdmin} 
                isDark={isDark} 
                toggleTheme={toggleTheme} 
            />
            <div className='info'>
                <Indicators 
                    className="indicators" 
                    isAdmin={isAdmin} 
                    checkAdmin={checkAdmin} 
                />
                <Widgets 
                    isAdmin={isAdmin} 
                    checkAdmin={checkAdmin} 
                />
            </div>
        </div>
    );  
}

export default App;