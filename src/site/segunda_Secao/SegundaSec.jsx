import React from 'react'
import './SegundaSec.css'
import corte_sobre from '../../assets/img/corte_sobre.png'
import { Datas } from '../datas/Datas'
import styled from 'styled-components'

const Bloco_corte = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`
const Img_Corte = styled.img`
  
  max-width: 100%;
  width: 1000px;
`

export const SegundaSec = () => {
  return (
    <div className='main'>
      <div className="principal">
          <div className="titulo_bloco">
            <h1 className='titulo_sobre'>Thomas Barber</h1> 
          </div>
        <Bloco_corte >
          <Img_Corte src={corte_sobre}/>
        </Bloco_corte >
        <div className="texto_sobre_bloco">
          <br />
          <div className="bloco_txt">

            <p className='texto-pag'>"Bem-vindo à Thomas Barber!
Na Thomas Barber, tradição e modernidade se encontram para oferecer a melhor experiência em cuidados masculinos. Somos mais do que uma barbearia: somos um espaço onde estilo, conforto e atendimento de qualidade andam lado a lado.

O que oferecemos:

Cortes de cabelo modernos e clássicos, feitos por profissionais especializados.

Barbear tradicional com navalha, garantindo precisão e estilo.

Design de barba personalizado, moldando seu visual de forma única.

Serviços de coloração, hidratação e cuidados com a pele masculina.

Ambiente acolhedor, música ambiente e café à disposição, para que cada visita seja relaxante e agradável.

Nossa missão é proporcionar confiança, bem-estar e autoestima aos nossos clientes. Cada corte, cada barba feita, cada detalhe, é pensado para valorizar seu estilo e personalidade.

Venha nos visitar e descubra porque a Thomas Barber é o lugar certo para cuidar do seu visual.."</p>
          </div>
        </div>
      </div>
      <Datas />
    </div>
    
    
  )
}

