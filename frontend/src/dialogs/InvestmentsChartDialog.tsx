import { ChartBar } from "@/components/ChartBar"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import api from "@/services/api"
import type { Summary } from "@/types/Summary"
import { useEffect, useState } from "react"

interface InvestmentsChartDialogProps {
    children: React.ReactNode
}

export function InvestmentsChartDialog({ children }: InvestmentsChartDialogProps) {

  const [summary, setSummary] = useState<Summary>()
    useEffect(() => {
        api.get('/investments/summary').then(response => {
            setSummary(response.data)
        })
    }, [])

  return (
    <Dialog>
        <Tooltip>
            <TooltipTrigger asChild>
                <DialogTrigger asChild>
                    {children}
                </DialogTrigger>
            </TooltipTrigger>
            <TooltipContent side='left' align='center'>
                <p>Gráfico</p>
            </TooltipContent>
        </Tooltip>
        <DialogContent>
        <DialogHeader>
            <DialogTitle>Gráfico de Investimentos</DialogTitle>
                <DialogDescription>
                    Aqui você pode acompanhar, com detalhes, os seu investimentos.
                </DialogDescription>
            </DialogHeader>
            <ChartBar data={summary?.totalByType || {}}/>
        </DialogContent>
    </Dialog>
  )
}
