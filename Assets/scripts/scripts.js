async function convertir () {

}


async function boton(){
    const res = await fetch("https://mindicador.cl/api/");
    const data = await res.json()
    
    const selector = document.querySelector("#selector") //Me quedé aquí con el bendito selector//
    let ValorSelector = Number(selector.value)
    const input = document.querySelector("#input")
    const ValorInput = Number(input.value)
    
    let resultado = 0
    if(ValorSelector === 1){
        resultado = ValorInput/data.dolar.valor
    }
    else if(ValorSelector === 2){
        resultado = ValorInput/data.euro.valor
    }
    else{
        alert("¡Algo salió mal!")
        return
    }
    resultado.toFixed(0)
    ActualizarConversion(ValorInput, resultado, ValorSelector)
}


function ActualizarConversion(ValorInput, resultado, ValorSelector){
    html = `<h3>${ValorInput} Pesos chilenos son ${resultado.toFixed(2)} ${ValorSelector === 1? `dólares` : `euros`
}` 
//Método "toFixed sacado de Gemini, Gracias Gemini"
    
    document.querySelector(".resultado").innerHTML = html
}
