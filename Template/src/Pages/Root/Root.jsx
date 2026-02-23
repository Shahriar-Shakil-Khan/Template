import React from 'react';
import Banner from '../../components/Banner/Banner'
import { Outlet } from 'react-router';
import Footer from '../../components/Footer/Footer';

const Root = () => {
    
    return (
        <div className='max-w-6xl mx-auto'>

            <Banner></Banner>
            <Outlet></Outlet>
            <Footer></Footer>
            
            

        </div>
    );
};

export default Root;