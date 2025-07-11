import React from 'react';
import { Outlet } from "react-router-dom";
import Navbar from '../Components/SharedComponents/NavBar';
import Footer from '../Components/SharedComponents/Footer';

const RootLayouts = () => {
    return (
        <div>
            <Navbar></Navbar>
            <Outlet></Outlet>
            <Footer></Footer>
            
        </div>
    );
};

export default RootLayouts;