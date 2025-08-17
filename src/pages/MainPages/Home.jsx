import React from 'react';
import Banner from '../../Components/HomePageComponents/Banner';
import AboutUs from '../../Components/HomePageComponents/AboutUs';
import CouponSection from '../../Components/HomePageComponents/CouponSection';
import AddressSection from '../../Components/HomePageComponents/AddressSection';
import ContactUs from '../../Components/HomePageComponents/ContactUs';
import ReviewSection from '../../Components/HomePageComponents/ReviewSection';
import HowToBook from '../../Components/HomePageComponents/HowToBook';
import SubscribeSection from '../../Components/HomePageComponents/SubscribeSection';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <AboutUs></AboutUs>
            <ReviewSection></ReviewSection>
            <HowToBook></HowToBook>
            <CouponSection></CouponSection>
            <AddressSection></AddressSection>
            <ContactUs></ContactUs>
            <SubscribeSection></SubscribeSection>
        </div>
    );
};

export default Home;