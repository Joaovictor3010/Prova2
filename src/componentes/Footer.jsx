import React from 'react'


const Footer = () => {
const ano = new Date().getFullYear()
return (
<footer className="footer">
<div className="container">João Victor de Paula — {ano}</div>
</footer>
)
}


export default Footer