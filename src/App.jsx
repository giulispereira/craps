import { useState } from 'react'
import './App.css'

function App() {
  const [dados, setDados] = useState("2")
  const [mensa, setMensa] = useState("Você tem mais chances, Continue!")


  return (
    <>
    <div className='header'>
     <img className='logo' src="public/craps.logo.png" alt="" />
     <h1>Craps Game</h1>
     <img className='capa' src="public/capa.jpg" alt="" />
     </div>
     <hr />
     <div className='jogo'>
      <div className='dadosaqui'>
     <img className='dados' src="dado1.png" alt="" />
     <img className='dados' src="dado1.png" alt="" />
     </div> 
     <p className='pontos'> Pontos!</p>
     <button>Jogar dados!</button>
     </div>
     <p></p> <br />
     <hr />
     <div className='asregras'>
     <p>Regras:</p>
     <ul>
      <li> <span className='regras'>8(oito):</span> Você vence</li>
      <li> <span className='regras'>7(sete):</span> Você perde</li>
      <li> <span className='regras'>Outro valor:</span> Jogo continua</li>
     </ul>
     </div>
     <p className='footer'>direitos reservados©</p>
    </>
  )
}

export default App
