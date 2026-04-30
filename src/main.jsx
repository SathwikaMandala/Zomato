import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'

import card from './card'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <h1 style={{textAlign:'center'}}>eternal logo</h1>
    <h2 style={{textAlign:'center'}}>POWERING INDIA’S CHANGING LIFESTYLES</h2>
    <div style={{display:'flex',justifyContent:'space-evenly'}}>
    {card("https://b.zmtcdn.com/data/o2_assets/d1eee2be61cf47e2332cb7c49475c0981739777714.png","Zomato")}
    {card("https://b.zmtcdn.com/data/o2_assets/071cb96db84f20eea3a39804e113bdee1739777655.png","Blinkit")}
    {card("https://b.zmtcdn.com/data/o2_assets/b750e7c0113f10cc6b3cec658c7229d71770799109.png","Distrit")}
    {card("https://b.zmtcdn.com/data/o2_assets/9207cd0fc68c4ac55cfd3bfa00c02a351739777699.png","Hyperpure")}
    
    
    </div>
  </StrictMode>,
)

