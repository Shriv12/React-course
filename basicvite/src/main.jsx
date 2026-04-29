import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { createBrowserRouter, createRoutesFromElements, RouterProvider, Route } from 'react-router-dom'
import Reactrouter from './Reactrouter.jsx'
import About from './components/ReactRouter/About/About.jsx'
import Home from './components/ReactRouter/Home/Home.jsx'
import Contact from './components/ReactRouter/Contact/Contact.jsx'
import User from './components/ReactRouter/User/User.jsx'
import Github, {getGithubInfo} from './components/ReactRouter/Github/Github.jsx'

const router = createBrowserRouter(
    createRoutesFromElements(
        <Route path='/' element={<Reactrouter/>}>
            <Route path='' element={<Home/>}/>
            <Route path='about' element={<About/>}/>
            <Route path='contact' element={<Contact/>}/>
            <Route path='user/' element={<User/>}>
                <Route path=':userId' element={<User/>}></Route>
            </Route>
            {/* <Route path='*' element={<div>Not found</div>}></Route> */}
            <Route loader={getGithubInfo} path='github' element={<Github/>}></Route>
        </Route>
    )
)

createRoot(document.getElementById('root')).render(
    // <App/>
    <RouterProvider router={router} />
)
