import { useState, useEffect } from 'react'
import api from '@/services/api'
import type { Investment } from '@/types/Investment'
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
import { toast } from "sonner"
import { DatePickerInput } from '@/components/DatePickerInput'
import type { InvestmentTypes } from '@/types/InvestmentTypes'

interface CreateInvestmentDialogProps {
    children: React.ReactNode
    onSuccess?(): void
}

export function CreateInvestmentDialog({children, onSuccess}: CreateInvestmentDialogProps) {

    const [symbol, setSymbol] = useState<string>()
    const [type, setType] = useState<string>()
    const [quantity, setQuantity] = useState<number>(1)
    const [purchasePrice, setPurchasePrice] = useState<number>()
    const [purchaseDate, setPurchaseDate] = useState<string>()
    const [isOpen, setIsOpen] = useState(false)

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {

        e.preventDefault()

        const investment: Investment = {

            id: undefined!,
            symbol: symbol!,
            type: type!,
            quantity: quantity!,
            purchasePrice: purchasePrice!,
            purchaseDate: purchaseDate!
        
        }

        try {
            const response = await api.post('/investments', investment)
            toast.success(`Investimento em "${response.data.symbol}" cadastrado com sucesso!`, {position: 'bottom-center'})
            setIsOpen(false)
            if (onSuccess) onSuccess()
        } catch (error) {
            console.error(error)
            toast.error('Erro ao cadastrar o investimento!', {position: 'bottom-center'})
        }
    }

    const [investmentTypes, setInvestmentTypes] = useState<InvestmentTypes[]>([])
    useEffect(() => {
        api.get('/investments/types').then((response) => {
            setInvestmentTypes(response.data)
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
                <TooltipContent side='left' align='center'>
                    <p>Adicionar</p>
                </TooltipContent>
            </Tooltip>

            <DialogContent className='sm:max-w-sm'>
                <form onSubmit={handleSubmit}>
                    <DialogHeader className='pb-4'>
                        <DialogTitle>Adicionar Investimento</DialogTitle>
                        <DialogDescription>
                            Aqui você pode adicionar um novo investimento ao seu portfolio.
                            Preencha os dados a seguir:
                        </DialogDescription>
                    </DialogHeader>

                    <FieldGroup>
                        <Field>
                            <FieldLabel htmlFor='symbol-input'>Símbolo</FieldLabel>
                            <Input id='symbol-input' name='symbol-input' type='text' onChange={(e) => setSymbol(e.target.value)} required/>
                        </Field>

                        <Field>
                            <FieldLabel htmlFor='type-select'>Tipo</FieldLabel>
                            <Select onValueChange={(value) => setType(value)} required>
                                
                                <SelectTrigger id='type-select' name='type-select' className='w-full'>
                                    <SelectValue placeholder='Selecione um tipo' />
                                </SelectTrigger>

                                <SelectContent>
                                    {
                                        investmentTypes.map((t) => (
                                            <SelectItem key={t.id} value={t.description}>{t.description}</SelectItem>
                                        ))
                                    }
                                </SelectContent>

                            </Select>
                        </Field>

                        <Field>
                            <FieldLabel htmlFor='quantity-input'>Quantidade</FieldLabel>
                            <Input id='quantity-input' name='quantity-input' type='number' defaultValue='1' min='1' step='1' onChange={(e) => setQuantity(e.target.valueAsNumber)} required/>
                        </Field>

                        <Field>
                            <FieldLabel htmlFor='purchase-price-input'>Valor da compra</FieldLabel>
                            <InputGroup>
                                <InputGroupAddon><InputGroupText>R$</InputGroupText></InputGroupAddon>
                                <InputGroupInput id='purchase-price-input' name='purchase-price-input' type='number' min='0.00' step='0.01' placeholder='0,00' onChange={(e) => setPurchasePrice(e.target.valueAsNumber)} required/>
                            </InputGroup>
                        </Field>

                        <Field>
                            <FieldLabel htmlFor='purchase-date-input'>Data da compra</FieldLabel>
                            <DatePickerInput id='purchase-date-input' name='purchase-date-input' onDateChange={(value) => setPurchaseDate(value.toISOString().split('T')[0])} required/>
                        </Field>
                    </FieldGroup>
                    
                    <DialogFooter className='pt-6'>
                        <ButtonGroup className='w-full'>
                            
                            <DialogClose asChild>
                                <Button variant='outline' className='w-1/2'>Cancelar</Button>
                            </DialogClose>

                            <Button type='submit' className='w-1/2'>Adicionar</Button>
                        
                        </ButtonGroup>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}