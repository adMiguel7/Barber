// Homepage.jsx
import React from 'react';
import Card_Descubra from '../card_descubra_plano/Card_Descubra';
import Navbar from '../navbar/Navbar';
import background from '../../assets/img/background_first.png';
import './Homepage.css';

export const Homepage = () => {
  return (
    <div
      className="fundo"
      style={{
        backgroundImage: `url(${background})`,
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        minHeight: '100vh'
      }}
    >
      <Navbar />
      <Card_Descubra />
    </div>
  );
};
