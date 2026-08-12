import React from 'react'
import logo from "../assets/logo.png"
import HomeIcon from '@mui/icons-material/Home';
import ViewSidebarIcon from '@mui/icons-material/ViewSidebar';
import SearchIcon from '@mui/icons-material/Search';
const Navbar = () => {
    return (
        <div className='h-20 w-full flex items-center bg-linear-to-r from-lime-900 via-lime-600 to-cyan-500 justify-between px-3'>
            <img src={logo} alt="" className='h-full w-auto object-contain'/>
        <div className='flex items-center justify-between gap-8 px-3 '>
            <HomeIcon className='scale-150 text-white'/>
            <ViewSidebarIcon className='scale-150 text-white'/>
            <SearchIcon className='scale-150 text-white'/>
        </div>
        </div>
    )
}

export default Navbar
