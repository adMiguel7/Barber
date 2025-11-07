import React from 'react';
import './Quinta_Secao.css';

export const Quinta_Secao = () => {
  return (
    <div className="container">
      <h2 className="titulo_mapa">Localização da Barbearia</h2>
      <div className="bloco_maps">
        <iframe 
          className="gmap_iframe mapa" 
          frameBorder="0" 
          scrolling="no" 
          marginHeight="0" 
          marginWidth="0" 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3958.065027892258!2d-35.97195778482656!3d-8.284597187376438!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7ab1ed1faeae7d29%3A0x21b0b7e31b3c7ed0!2sUNIFAVIP%20Wyden%20Caruaru!5e0!3m2!1spt-BR!2sbr!4v1695555555555!5m2!1spt-BR!2sbr"
          width="100%" 
          height="450"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Mapa UNIFAVIP Wyden Caruaru"
        ></iframe>
      </div>
    </div>
  )
}
