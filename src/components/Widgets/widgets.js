import React, {useState} from 'react';
import './widgets.css';

const Widgets = ({isAdmin}) => {

  const[moreBtn, setMoreBtn] = useState("⋮");
      const mouseOver = () => {
          setMoreBtn("Подробнее");
      };
      const mouseLeave = () => {
          setMoreBtn("⋮");
      };

  const more = () => {
    alert ('"Подробная информация о заказах скоро будет доступна!"')
  }
  
  const orders = [
    { type: 'Новые:', quantity: 8 },
    { type: 'В сборке:', quantity: 12 },
    { type: 'Отгружены, завершены или отменены:', quantity: 20 },
  ];

  return (
    <div className="widgets">
      <div className = "headerWidgets">
      <h3 className="widgets-title">Заказы:</h3>
      {isAdmin && <button className="settings" onClick = {more} onMouseOver={mouseOver} onMouseLeave={mouseLeave}>{moreBtn}</button>}
      </div>
      <div className="widgets-grid">
        {orders.map(item=> (
          <div className="widget">
            <h4>{item.type}</h4>
            <div className="quantity">{item.quantity}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Widgets;