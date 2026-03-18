import React from 'react';
import Nabvar from '../Navbar/Nabvar';
import { Outlet } from 'react-router';
import Footer from '../Footer/Footer';

const Root = () => {
    return (
        <div>
            <Nabvar></Nabvar>
                <div className='bg-gray-200'>
                    <Outlet></Outlet>
                </div>
            <Footer></Footer>
        </div>
    );
};

export default Root;