import React from 'react';
import './styles.css';

const Header = () => {
  return (
    <header>
      <h1>Travel Booking System</h1>
      <nav>
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/reserva">Reserva</a></li>
          <li><a href="/contato">Contato</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
