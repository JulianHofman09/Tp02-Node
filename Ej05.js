import { URL } from "url"

export function parsearUrl(direccion){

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

}