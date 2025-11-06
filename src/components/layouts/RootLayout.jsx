import React from 'react';
import Navbar from '../Navbar/Navbar';
import { Outlet } from 'react-router-dom'; // Correct import!

const RootLayout = () => {
    return (
        <div className='max-w-7xl mx-auto'>
            <Navbar />
            <Outlet />
        </div>
    );
};

export default RootLayout;
