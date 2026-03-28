import React, {useContext} from 'react'
import {GlobalContext} from "../context/GlobalState"

const IngresosEgresos = () => {
    const {movimientos} = useContext(GlobalContext)
    const importes = movimientos.map(movimiento => movimiento.importe)

    //egresos 
    const egresos = importes 
        .filter(item => item < 0)
        .reduce((acc,item) => (acc += item), 0).toFixed(2)
    //ingresos 
    const ingresos = importes 
        .filter(item => item > 0)
        .reduce((acc,item) => (acc += item), 0).toFixed(2)
    return(
        <div className='inc-exp-container'>
            <div>
                <h4>Ingresos</h4>
                <p className ="money plus"> +${ingresos}</p>
            </div>
            <div>
                <h4>Egresos</h4>
                <p className ="money minus"> ${egresos}</p>
            </div>
        </div>
    )
}

export default IngresosEgresos