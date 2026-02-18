import { useEffect, useState } from 'react'
import api from '@/services/api'
import './AppHome.css'

import GlobalHeader from '@/components/GlobalHeader'
import InvestmentCard from '@/components/InvestmentCard'
import ActionMenu from '@/components/ActionMenu'
import type { Investment } from '@/types/Investment'
import type { Summary } from '@/types/Summary'

function AppHome() {

    const [investments, setInvestments] = useState<Investment[]>([])

    const fetchInvestments = (async () => {
        await api.get('/investments').then((response) => {
            setInvestments(response.data)
        })
    })

    const investmentCardRender = () => {
        if (investments.length === 0) {
            return (<div></div>)
        } else {
            return investments.map((i, k) => (
                <InvestmentCard key={k} investment={i} onReturn={handleInvestmentChange}/>
            ))
        }
    }

    const [summary, setSummary] = useState<Summary>()

    const fetchSummary = (async () => {
        await api.get('/investments/summary').then(response => {
            setSummary(response.data)
        })
    })
    
    useEffect(() => {fetchInvestments()}, [])
    useEffect(() => {fetchSummary()}, [])

    const handleInvestmentChange = (async () => {
        await fetchInvestments()
        await fetchSummary()
    })

    return (
        <>
            <div className='flex flex-col h-screen w-full p-4 gap-4'>

                <GlobalHeader count={summary?.assetCount} total={summary?.totalInvested}/>

                <main className='grid grid-cols-4 grid-flow-row h-full w-full gap-2 overflow-y-auto no-scrollbar'>
                    {
                        investmentCardRender()
                    }
                </main>
                
                <ActionMenu className='absolute bottom-4 right-4' onReturn={handleInvestmentChange}/>
            </div>
        </>
    )
}

export default AppHome