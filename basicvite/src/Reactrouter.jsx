import { Outlet } from 'react-router-dom'
import Header from "./components/ReactRouter/Header/Header"
import Footer from "./components/ReactRouter/Footer/Footer"

function Reactrouter(){
    return (
        <>
            <Header/>
            <Outlet/>
            <Footer/>
        </>
    )
}

export default Reactrouter