import Link from 'next/link'
import React from 'react'
import HandleSideBarOnMobaile from './HandleSideBarOnMobaile'
import Login_button from './LoginButton';

// All list items
export const ListItems = ({className}) => {
    const classes = `flex bg-gray-200 px-2 md:px-3 lg:px-4 py-1 md:py-2 rounded-xl md:rounded-2xl hover:bg-gray-400 cursor-pointer ${className}`
    return <>
        <li className={classes}>
            <Link href={'/'}>Home</Link>
        </li>
        <li className={classes}>
            <Link href={'/about'}>About</Link>
        </li>
        <li className={classes}>
            <Link href={'/products'}>Products</Link>
        </li>
        <li className={classes}>
            <Link href={'/dashboard/add-product'}>Add Product</Link>
        </li>
    </>
}; 
// Login Register Button are here
export const LoginRegister = ({className}) => {
    const classes = `flex bg-gray-200 px-2 md:px-3 lg:px-4 py-1 md:py-2 rounded-xl md:rounded-2xl hover:bg-gray-400 cursor-pointer ${className}`
    return (
        <>
            <Login_button classes={classes} />
        </>
    )
}
export default function Navbar() {
    return (
        <div>
            <div className="container p-3 flex justify-between mx-auto mb-2 md:mb-4 lg:mb-5">
                <div className="flex items-center gap-2 md:gap-4 lg:gap-6">
                    <Link href={'/'}> Logo </Link>
                    <ul className="items-stretch hidden space-x-3 lg:flex">
                        <ListItems ></ListItems>
                    </ul>
                </div>
                {/* On Desktop Login Register Buttons */}
                <div className="items-center flex-shrink-0 hidden lg:flex">
                    <LoginRegister></LoginRegister>
                </div>
                {/* Mobiale Side bar */}
                <div className='p-4 lg:hidden'>
                    <HandleSideBarOnMobaile />
                </div>
            </div>
        </div>
    )
}
