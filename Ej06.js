import { URL } from "url"

export function parsearUrl2(direccion){

    try{

        let url = new URL(direccion)

        let parametros = {}

        url.searchParams.forEach((valor, clave) => {
            parametros[clave] = valor
        })

        return {
            host: url.origin,
            pathname: url.pathname,
            parametros: parametros
        }

    }catch(error){

        console.log("Se produjo una excepción:")
        console.log(error.message)

    }

}