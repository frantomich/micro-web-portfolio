import { useState } from 'react'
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
import { ButtonGroup } from '@/components/ui/button-group'
import { Button } from '@/components/ui/button'
import type { Investment } from '@/types/Investment'
import { toast } from 'sonner'

interface DeleteInvestmentDialogProps {
    children: React.ReactNode
    investment: Investment
    onSuccess?(): void
}

export function DeleteInvestmentDialog({children, investment, onSuccess}: DeleteInvestmentDialogProps) {

    const [isOpen, setIsOpen] = useState(false)

    const handleSubmit = async () => {

        try {
            await api.delete(`/investments/${investment.id}`)
            toast.success(`Investimento em "${investment.symbol}" deletado com sucesso!`, {position: 'bottom-center'})
            setIsOpen(false)
            if (onSuccess) onSuccess()
        } catch (error) {
            console.error(error)
            toast.error(`Erro ao deletar o investimento!`, {position: 'bottom-center'})
        }
    }

    return (
        
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <Tooltip>
                <TooltipTrigger asChild>
                    <DialogTrigger asChild>
                        {children}
                    </DialogTrigger>
                </TooltipTrigger>
                <TooltipContent side='bottom' align='center'>
                    <p>Excluir</p>
                </TooltipContent>
            </Tooltip>

            <DialogContent className='sm:max-w-sm'>
                    <DialogHeader>
                        <DialogTitle>Deletar Investimento</DialogTitle>
                        <DialogDescription>
                            Aqui você irá deletar o seu investimento em <b>{investment.symbol}</b>!
                            Tem certeza que deseja fazer isso?
                        </DialogDescription>
                    </DialogHeader>
                    
                    <DialogFooter>
                        <ButtonGroup className='w-full'>
                            
                            <DialogClose asChild>
                                <Button variant='outline' className='w-1/2'>Cancelar</Button>
                            </DialogClose>

                            <Button variant='destructive' className='w-1/2' onClick={handleSubmit}>Deletar</Button>
                        
                        </ButtonGroup>
                    </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}