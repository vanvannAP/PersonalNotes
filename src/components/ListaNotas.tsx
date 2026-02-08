import {Nota} from "./Nota";

type ListaNotas = {
    listaNotas: string[]
    borrarNota: (index: number)=> void
}

export const ListaNotas = ({listaNotas, borrarNota}:ListaNotas)=>{
    return (
        <div className="noteList">
            {listaNotas.map((nota, index)=>(
                <Nota key={index} nota = {nota} borrarNota={()=> borrarNota(index)}></Nota>
            )
            )}
        </div>
    )
}