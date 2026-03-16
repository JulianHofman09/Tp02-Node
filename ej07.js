import countryToCurrency from "country-to-currency"
import currencyCodes from "currency-codes"

export function obtenerMoneda(pais){

  
    let codigo = countryToCurrency[pais]


    let moneda = currencyCodes.code(codigo)

    return moneda.currency
}