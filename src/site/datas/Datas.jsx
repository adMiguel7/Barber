import React from 'react';
import './Datas.css';

export const Datas = () => {
  return (
    <div className="main-data">
        <div className="bloco-datas">
            <div className="quadrado-preto">
                <h1 className="titulo-quadrado">DOM</h1>
                <p className="horario">Fechado</p>
            </div>
            <div className="quadrado">
                <h1 className="titulo-quadrado">SEG</h1>
                <p className="horario">09:00-19:00</p>
            </div>
            <div className="quadrado">
                <h1 className="titulo-quadrado">TER</h1>
                <p className="horario">09:00-19:00</p>
            </div>
            <div className="quadrado">
                <h1 className="titulo-quadrado">QUA</h1>
                <p className="horario">09:00-19:00</p>
            </div>
            <div className="quadrado">
                <h1 className="titulo-quadrado">QUI</h1>
                <p className="horario">09:00-19:00</p>
            </div>
            <div className="quadrado">
                <h1 className="titulo-quadrado">SEX</h1>
                <p className="horario">09:00-19:00</p>
            </div>
            <div className="quadrado-preto">
                <h1 className="titulo-quadrado">SAB</h1>
                <p className="horario">Fechado</p>
            </div>
        </div>
        
        <div className="barra">
            <div className="linha"></div>
        </div>
    </div>
  );
}
