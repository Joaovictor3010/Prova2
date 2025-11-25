import React from 'react'
import { NavLink } from 'react-router-dom'


const Navbar = () => {
return (
<nav className="navbar">
<div className="container" style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
<div style={{display:'flex',alignItems:'center'}}>
<strong style={{marginRight:'1rem'}}>MiniCatálogo</strong>
<NavLink to="/" end className={({isActive})=> isActive? 'active':''} style={{color:'#fff',marginRight:12}}>Home</NavLink>
<NavLink to="/filmes" className={({isActive})=> isActive? 'active':''} style={{color:'#fff',marginRight:12}}>Filmes</NavLink>
<NavLink to="/cadastrar" className={({isActive})=> isActive? 'active':''} style={{color:'#fff',marginRight:12}}>Cadastrar Filme</NavLink>
<NavLink to="/sobre" className={({isActive})=> isActive? 'active':''} style={{color:'#fff'}}>Sobre</NavLink>
</div>
<div style={{fontSize:12,opacity:0.9}}>Vite + React + Firebase</div>
</div>
</nav>
)
}


export default Navbar