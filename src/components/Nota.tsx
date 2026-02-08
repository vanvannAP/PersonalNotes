type Nota = { 
    nota: string
    borrarNota: ()=> void 
}

export const Nota = ({nota, borrarNota}: Nota)=> {
    return (
        <div className="note">
            <span>{nota}</span>
            <button onClick={borrarNota}>Borrar</button>
        </div>
    )
}