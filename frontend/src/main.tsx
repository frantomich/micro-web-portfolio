import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { TooltipProvider } from '@/components/ui/tooltip'
import { Toaster } from "@/components/ui/sonner"
import AppRoutes from '@/routes'
import '@/index.css'

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <TooltipProvider>
            <AppRoutes />
        </TooltipProvider>
        <Toaster/>
    </StrictMode>,
)
