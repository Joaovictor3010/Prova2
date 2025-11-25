import React, { useEffect, useState } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { db } from "../Firebase/config";


const Filmes = () => {
const [filmes, setFilmes] = useState([])
const [loading, setLoading] = useState(true)
const [error, setError] = useState(null)


useEffect(()=>{
const fetch = async ()=>{
try{
const snapshot = await getDocs(collection(db, 'filmes'))
const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
setFilmes(list)
}catch(err){
console.error(err)
setError('Erro ao obter filmes')
}finally{
setLoading(false)
}
}
fetch()
},[])


return (
<div className="container">
<h2>Filmes Cadastrados</h2>
{loading && <p>Carregando...</p>}
{error && <p>{error}</p>}
{!loading && filmes.length === 0 && <p>Nenhum filme cadastrado.</p>}


{filmes.map(f => (
<div key={f.id} className="card">
<h3>{f.titulo}</h3>
<p><strong>Gênero:</strong> {f.genero}</p>
<p><strong>Ano:</strong> {f.ano}</p>
</div>
))}
</div>
)
}


export default Filmes