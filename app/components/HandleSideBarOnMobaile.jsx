"use client"
import React, { useState } from 'react'
import { ListItems, LoginRegister } from './Navbar';

export default function HandleSideBarOnMobaile() {
    const [isOpen, SetIsOpen] = useState(false);
    const handleOpen = () => {
        SetIsOpen(prev => !prev)
    }

    return (
        <div>
            <button className='cursor-pointer relative z-20' onClick={handleOpen}>
                {!isOpen ? (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6 text-gray-800">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
                    </svg>
                ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 text-white">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                    </svg>
                )}
            </button>

            {/* Nav Bar Content  */}
            {isOpen && (
                <>
                    <div className='relative' onClick={handleOpen}>
                        <div className='bg-white rounded-xl drop-shadow-2xl drop-shadow-gray-800 w-40 h-auto absolute top-2 right-6 z-20'>
                            <ul className='flex flex-col gap-2 items-center py-3'>
                                <ListItems className={'w-3/4 justify-center'} ></ListItems>
                                <LoginRegister className={'w-3/4 justify-center'} />
                            </ul>
                        </div>
                    </div>
                    <div onClick={handleOpen} className={`bg-gray-600 backdrop-blur-3xl absolute top-0 left-0  w-full h-full ${isOpen ? "opacity-70" : 'opacity-0'}`}></div>
                </>
            )}
        </div>
    )
}
