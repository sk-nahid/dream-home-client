import React from 'react';
import Banner from '../../Components/HomePageComponents/Banner';
import AboutUs from '../../Components/HomePageComponents/AboutUs';
import CouponSection from '../../Components/HomePageComponents/CouponSection';
import AddressSection from '../../Components/HomePageComponents/AddressSection';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <AboutUs></AboutUs>
            <CouponSection></CouponSection>
            <AddressSection></AddressSection>
        </div>
    );
};

export default Home;