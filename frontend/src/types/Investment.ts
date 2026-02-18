//Tipo personalizado que descreve um investimento.

interface Investment {
    
    id: string,
    type: string,
    symbol: string,
    quantity: number,
    purchasePrice: number,
    purchaseDate: string

}

export {type Investment}