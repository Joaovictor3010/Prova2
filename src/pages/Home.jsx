import React from 'react'


const Home = () => {
return (
<div className="container">
<h1>Bem-vindo ao MiniCatálogo de Filmes</h1>
<p>Esse projeto demonstra cadastro e listagem de filmes usando React (Vite) e Firebase Firestore.</p>
<div className="card">
<h3>Como usar</h3>
<ol>
<li>Acesse <strong>Cadastrar Filme</strong> para adicionar um filme ao Firestore.</li>
<li>Acesse <strong>Filmes</strong> para ver a lista dos filmes cadastrados.</li>
</ol>
</div>
</div>
)
}


export default Home