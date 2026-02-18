import { Card, CardContent } from '@/components/ui/card'

interface GlobalHeaderProps {
    count?: number
    total?: number
}

function GlobalHeader({count, total}: GlobalHeaderProps) {

    if (!count) count = 0
    if (!total) total = 0
    
    return (
        <>
            <header className='grid-cols-1'>
                <Card className='w-full items-center justify-center p-4'>
                    <CardContent className='w-full'>
                        <div className='flex flex-row w-full justify-between items-center p-0'>

                            <div className='w-1/3 p-0'></div>

                            <div className='flex flex-row justify-center items-center w-1/3 p-0'>
                                <h1 className='text-3xl font-bold text-center'>Micro Web Portfolio</h1>
                            </div>

                            <div className='flex flex-col justify-center items-end w-1/3 p-0'>
                                <div className='flex flex-col w-auto text-sm justify-center items-center p-0'>
                                    <p>Ativos: {count}</p>
                                    <p>Total: {total.toLocaleString('pt-br', {style: 'currency', currency: 'BRL'})}</p>
                                </div>
                            </div>

                        </div>
                    </CardContent>
                </Card>
            </header>
        </>
    )    
}

export default GlobalHeader