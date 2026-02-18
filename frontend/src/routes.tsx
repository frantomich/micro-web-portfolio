import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppHome from '@/pages/home/AppHome'

export default function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<AppHome/>}/>
            </Routes>
        </BrowserRouter>
    )
}