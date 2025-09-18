import React from 'react'

import LogoImage from "../assets/images/Logo.jpg"
import { ClipboardList, LayoutDashboard ,History,Receipt,Bell, ListOrdered} from 'lucide-react'
import Logoimage from "../assets/images/logo.jpg"
import Logo1image from "../assets/images/logo1.jpg"
import './Header.css'
import Menuitems from './Menuitems'




const Header = () => {

     const menuItems = [
        {
            id:1,
            label:"Dashboard",
            icon:<LayoutDashboard/>
        },
        {
            id:2,
            label:"Order list",
            icon:<ListOrdered/>
        },
        {
            id:3,
            label:"History",
            icon:<History/>
        },
        {
            id:4,
            label:"Bills",
            icon:<Bell/>
        }

     ]
     const loreomItems=[
      
     ]
  return (
   <>
     <header className='flex justify-between item-center auto-container'>
        <div className='flex items-center gap-8 font-medium'>
           <div>
            <img src={Logoimage} alt="" />
           </div>
           <span className='font' >Logo Here</span>
        </div>
        <nav className='flex'>
           <ul className='flex gap-10 items-center'>
           {
            menuItems.map((item)=>(
                <Menuitems key={item.id} itemIcon={item.icon} itemLabel={item.label}/>
            ))
           }
           </ul>
        </nav>
        <div className='flex gap-6 items-center'>
            <span><Bell/></span>
           <div>
            <img src={Logo1image} alt="" />
           </div>
        </div>
        
     </header>
     <div className='flex justify-between'>
     <div className='flex gap-[920px] top-bar'>
      <div className='order-list'>Order List</div>
      <div className='text-[15px] text-[#A6A6A6]'>See all</div>
     </div>
     <div className='customer'>
      customer information
     </div>
     </div>
   </>
  )
}

export default Header