import { useState, useEffect } from 'react'
import api from '@/services/api'
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
import { ButtonGroup } from '@/components/ui/button-group'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
    InputGroupText,
} from '@/components/ui/input-group'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { DatePickerInput } from '@/components/DatePickerInput'
import type { Investment } from '@/types/Investment'
import type { InvestmentTypes } from '@/types/InvestmentTypes'
import { toast } from 'sonner'

interface UpdateInvestmentDialogProps {
    children: React.ReactNode
    investment: Investment
    onSuccess?(): void
}

export function UpdateInvestmentDialog({children, investment, onSuccess}: UpdateInvestmentDialogProps) {

    const [isOpen, setIsOpen] = useState(false)

    const [symbol, setSymbol] = useState<string>(investment.symbol)
    const [type, setType] = useState<string>(investment.type)
    const [quantity, setQuantity] = useState<number>(investment.quantity)
    const [purchasePrice, setPurchasePrice] = useState<number>(investment.purchasePrice)
    const [purchaseDate, setPurchaseDate] = useState<string>(investment.purchaseDate)

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {

        e.preventDefault()

        investment.symbol = symbol
        investment.type = type
        investment.quantity = quantity
        investment.purchasePrice = purchasePrice
        investment.purchaseDate = purchaseDate

        try {
            const response = await api.put('/investments', investment)
            toast.success(`Investimento em "${response.data.symbol}" atualizado com sucesso!`, {position: 'bottom-center'})
            setIsOpen(false)
            if (onSuccess) onSuccess()
        } catch (error) {
            console.error(error)
            toast.error('Erro ao atualizar o investimento!', {position: 'bottom-center'})
        }
    }

    const [types, setTypes] = useState<InvestmentTypes[]>([])
    useEffect(() => {
        api.get('/investments/types').then((response) => {
            setTypes(response.data)
        })
    }, [])

    return (
        
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <Tooltip>
                <TooltipTrigger asChild>

                    <DialogTrigger asChild>
                        {children}
                    </DialogTrigger>
                    
                </TooltipTrigger>
                <TooltipContent side='bottom' align='center'>
                    <p>Editar</p>
                </TooltipContent>
            </Tooltip>

            <DialogContent className='sm:max-w-sm'>
                <form onSubmit={handleSubmit}>
                    <DialogHeader className='pb-4'>
                        <DialogTitle>Editar Investimento</DialogTitle>
                        <DialogDescription>
                            Aqui você pode editar seu investimento.
                            Altere os dados que quiser:
                        </DialogDescription>
                    </DialogHeader>

                    <FieldGroup>
                        <Field>
                            <FieldLabel htmlFor='symbol-input'>Símbolo</FieldLabel>
                            <Input id='symbol-input' name='symbol-input' type='text' defaultValue={investment.symbol} onChange={e => setSymbol(e.target.value)} required/>
                        </Field>

                        <Field>
                            <FieldLabel htmlFor='type-select'>Tipo</FieldLabel>
                            <Select defaultValue={investment.type} onValueChange={value => setType(value)} required>
                                
                                <SelectTrigger id='type-select' name='type-select' className='w-full'>
                                    <SelectValue placeholder='Selecione um tipo' />
                                </SelectTrigger>

                                <SelectContent>
                                    {
                                        types.map((t) => (
                                            <SelectItem key={t.id} value={t.description}>{t.description}</SelectItem>
                                        ))
                                    }
                                </SelectContent>

                            </Select>
                        </Field>

                        <Field>
                            <FieldLabel htmlFor='quantity-input'>Quantidade</FieldLabel>
                            <Input id='quantity-input' name='quantity-input' type='number' min='1' step='1' defaultValue={investment.quantity} onChange={e => setQuantity(e.target.valueAsNumber)} required/>
                        </Field>

                        <Field>
                            <FieldLabel htmlFor='purchase-price-input'>Valor da compra</FieldLabel>
                            <InputGroup>
                                <InputGroupAddon><InputGroupText>R$</InputGroupText></InputGroupAddon>
                                <InputGroupInput id='purchase-price-input' name='purchase-price-input' type='number' min='0.00' step='0.01' placeholder='0,00' defaultValue={investment.purchasePrice} onChange={e => setPurchasePrice(e.target.valueAsNumber)} required/>
                            </InputGroup>
                        </Field>

                        <Field>
                            <FieldLabel htmlFor='purchase-date-input'>Data da compra</FieldLabel>
                            <DatePickerInput id='purchase-date-input' name='purchase-date-input' defaultDate={new Date(investment.purchaseDate)} onDateChange={value => setPurchaseDate(value.toISOString().split('T')[0])} required/>
                        </Field>
                    </FieldGroup>
                    
                    <DialogFooter className='pt-6'>
                        <ButtonGroup className='w-full'>
                            
                            <DialogClose asChild>
                                <Button variant='outline' className='w-1/2'>Cancelar</Button>
                            </DialogClose>

                            <Button type='submit' className='w-1/2'>Atualizar</Button>
                        
                        </ButtonGroup>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}