import { useState } from 'react'
import { ButtonGroup } from '@/components/ui/button-group'
import { Button } from '@/components/ui/button'

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

import {
    Menu,
    CirclePlus,
    ChartNoAxesCombined
} from 'lucide-react'

import { CreateInvestmentDialog } from '../dialogs/CreateInvestmentDialog'
import { InvestmentsChartDialog } from '@/dialogs/InvestmentsChartDialog'

interface ActionMenuProps {
    onReturn?(): void
    className?: string
}

function ActionMenu({onReturn, className}: ActionMenuProps){

    const [isOpen, setIsOpen] = useState(false)
    
    const handleReturn = (() => {
        setIsOpen(false)
        if (onReturn) onReturn()
    })

    return (
        <>
            <Popover open={isOpen} onOpenChange={setIsOpen}>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <PopoverTrigger asChild>

                            <Button className={className} variant='outline' size='icon-xl'>
                                <Menu/>
                            </Button>

                        </PopoverTrigger>
                    </TooltipTrigger>

                    <TooltipContent side='left' align='center'>
                        Menu
                    </TooltipContent>

                </Tooltip>
                
                <PopoverContent side='top' align='center' className='w-auto p-0'>
                    <ButtonGroup orientation='vertical' className='w-full'>
                        
                        <InvestmentsChartDialog>
                            <Button variant='outline' size='icon-xl'>
                                <ChartNoAxesCombined/>
                            </Button>
                        </InvestmentsChartDialog>
                        
                        <CreateInvestmentDialog onSuccess={handleReturn}>
                                <Button variant='outline' size='icon-xl'>
                                <CirclePlus/>
                            </Button>
                        </CreateInvestmentDialog>

                    </ButtonGroup>
                </PopoverContent>
            </Popover>
        </>
    )
}

export default ActionMenu