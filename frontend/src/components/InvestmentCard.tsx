import { UpdateInvestmentDialog } from '@/dialogs/UpdateInvestmentDialog'
import { DeleteInvestmentDialog } from '@/dialogs/DeleteInvestimentDialog'

import {
    Card,
    CardHeader,
    CardContent,
    CardFooter,
    CardTitle
} from '@/components/ui/card'
import { ButtonGroup } from '@/components/ui/button-group'
import { Button } from '@/components/ui/button'
import { SquarePen, Trash } from 'lucide-react'

import type { Investment } from '@/types/Investment'

interface InvestmentCardProps {
    investment: Investment
    onReturn?(): void
}

function InvestmentCard({investment, onReturn}: InvestmentCardProps) {
    return (
        <>
            <Card className='w-full max-w-sm max-h-fit'>
                <CardHeader>
                    <CardTitle className='text-center'>{investment.symbol}</CardTitle>
                </CardHeader>

                <CardContent>
                    <p><b>Tipo:</b> {investment.type}</p>
                    <p><b>Quantidade:</b> {investment.quantity.toString()}</p>
                    <p><b>Preço de compra:</b> {investment.purchasePrice.toLocaleString('pt-br', {style: 'currency', currency: 'BRL'})}</p>
                    <p><b>Data da compra:</b> {new Date(investment.purchaseDate).toLocaleDateString()}</p>
                </CardContent>

                <CardFooter>
                    <ButtonGroup className='w-full'>

                        <UpdateInvestmentDialog investment={investment} onSuccess={onReturn}>
                            <Button variant='outline' size='icon-lg' className='w-1/2'>
                                <SquarePen/>
                            </Button>
                        </UpdateInvestmentDialog>

                        <DeleteInvestmentDialog investment={investment} onSuccess={onReturn}>
                            <Button variant='outline' size='icon-lg' className='w-1/2'>
                                <Trash/>
                            </Button>
                        </DeleteInvestmentDialog>
                        
                    </ButtonGroup>
                </CardFooter>
            </Card>
        </>
    )
}

export default InvestmentCard