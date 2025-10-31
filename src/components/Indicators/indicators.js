import React, {useState} from 'react';
import './indicators.css';

const Indicators = ({isAdmin}) => {

  const[moreBtn, setMoreBtn] = useState("⋮");
    const mouseOver = () => {
        setMoreBtn("Подробнее");
    };
    const mouseLeave = () => {
        setMoreBtn("⋮");
    };

  const financialData = [
    { title: 'Выручка:', amount: '250 034 ₽', change: '+15%' },
    { title: 'Валовая прибыль:', amount: '10 000 ₽', change: '+15%' },
    { title: 'Основные расходы:', amount: '145 334 ₽', change: '-15%' },
    { title: 'Прочие расходы:', amount: '15 334 ₽', change: '-15%' },
  ];

  return (
  <div className="indicators">
    <div className= "headerIndicators">
    <h3 className="indicators-title">Финансовые показатели:</h3>
    {isAdmin && <button className="settings" onMouseOver = {mouseOver} onMouseLeave={mouseLeave}>{moreBtn}</button>}
    </div>  
      <div className="indicators-grid">
        {isAdmin && financialData.map(item => <div className = 'indicator' >
            <h2>{item.title}</h2>
             <div className="amount-line">
              <h4>{item.amount}</h4> 
              <h4 className={`change ${item.change.startsWith('+') ? 'positive' : 'negative'}`}>
              {item.change}
            </h4>
          </div>
        </div>) }
      </div>
    </div>
  );
};

export default Indicators;