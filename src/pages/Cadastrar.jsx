import React, { useState } from 'react'
import { collection, addDoc } from 'firebase/firestore'
import { db } from "../Firebase/config";



const Cadastrar = () => {
const [titulo, setTitulo] = useState('')
const [genero, setGenero] = useState('')
const [ano, setAno] = useState('')
const [status, setStatus] = useState(null)


const handleSubmit = async (e) => {
e.preventDefault()
setStatus(null)


if(!titulo || !genero || !ano){
setStatus({ type:'error', message:'Preencha todos os campos.' })
return
}


const anoNum = Number(ano)
if(Number.isNaN(anoNum)){
setStatus({ type:'error', message:'Ano deve ser um número.' })
return
}


try{
await addDoc(collection(db, 'filmes'), {
titulo: titulo.trim(),
genero: genero.trim(),
ano: anoNum
})
setTitulo('')
setGenero('')
setAno('')
setStatus({ type:'success', message:'Filme cadastrado com sucesso!' })
}catch(err){
console.error(err)
setStatus({ type:'error', message:'Erro ao cadastrar. Verifique o console.' })
}
}


return (
<div className="container">
<h2>Cadastrar Filme</h2>
<form onSubmit={handleSubmit} style={{maxWidth:480}}>
<div className="form-field">
<label>Título</label>
<input value={titulo} onChange={e=>setTitulo(e.target.value)} />
</div>
<div className="form-field">
<label>Gênero</label>
<input value={genero} onChange={e=>setGenero(e.target.value)} />
</div>
<div className="form-field">
<label>Ano</label>
<input value={ano} onChange={e=>setAno(e.target.value)} type="number" />
</div>
<button className="btn btn-primary" type="submit">Salvar</button>
</form>


{status && (
<div style={{marginTop:12}} className="card">
<strong>{status.type === 'success' ? 'Sucesso' : 'Erro'}:</strong> {status.message}
</div>
)}
</div>
)
}


export default Cadastrar