import { useState, useRef } from "react";
import {ListaNotas} from './ListaNotas';




export const NotasApp = () => {
    const [nuevaNota, setNuevaNota] = useState<string>('')
    const [listaNotas, setListaNotas] = useState<string[]>([])
    const textareaRef = useRef<HTMLTextAreaElement | null>(null)

    const handleAddNote = () => {
        if (nuevaNota.trim()==='') return
        setListaNotas(notasAnteriores => [... notasAnteriores, nuevaNota])
        setNuevaNota('')

    if (textareaRef.current) {
        textareaRef.current.style.height = "auto"
        }
    }

    const handleBorrarNota = (index:number) => {
        setListaNotas(notas => notas.filter((_, i)=> i !== index))
    }

    return (
        <div>
            <h1>Lista de Notas</h1>
            <div className = "form-note">
                <textarea //Ajusta el texto junto con el campo
                    ref={textareaRef}
                    value={nuevaNota}
                    onChange={(e) => { 
                        setNuevaNota(e.target.value)
                        e.target.style.height = "auto"
                        e.target.style.height = `${e.target.scrollHeight}px`
                }}
                placeholder="Nueva Nota"
                rows={1}
                />

                    <button onClick={handleAddNote} >Agregar Nota</button>
                

            </div>
            <ListaNotas listaNotas={listaNotas} borrarNota = {handleBorrarNota}></ListaNotas>
        </div>
    )
}