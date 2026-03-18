import React from 'react';
import playStore from '../../assets/playStore.png'
import appStore from '../../assets/appStore.png'
import heroIMG from '../../assets/hero.png'

const Banner = () => {
    return (
        <div className=' mb-18 pt-18'>
            <div className='max-w-11/12 mx-auto min-h-screen flex flex-col items-center gap-6'>
                <h1 className='text-4xl md:text-6xl font-bold text-center'>We Build <br /> <span className='bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent'>Productive</span> Apps</h1>
            <p className='text-lg text-gray-500 px-10 md:px-20 lg:px-50 text-center'>At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.Our goal is to turn your ideas into digital experiences that truly make an impact.</p>
            <div className='flex gap-4 items-center'>
                <a target='_blank' href="https://play.google.com/store/apps?hl=en"><button className='btn flex items-center gap-2 rounded-lg'><img className='w-6' src={playStore} alt="" /><span>Play Store</span></button></a>
                <a target='_blank' href="https://apps.apple.com/us/iphone/today"><button className='btn flex items-center gap-2 rounded-lg'><img className='w-6' src={appStore} alt="" /><span>App Store</span></button></a>
            </div>
            <img src={heroIMG} alt="" />
            </div>
            <div className='bg-gradient-to-r from-[#632EE3] to-[#9F62F2] -mt-3 py-14 '>
                <div className=' max-w-10/12 mx-auto'>
                    <h2 className='text-4xl font-bold text-center text-white'>Trusted by Millions, Built For You</h2>
                <div className='md:flex justify-between  mt-14 px-30 sm:space-y-6'>
                    <div className='text-center space-y-2'>
                        <p className='text-gray-300'>Total Downloads</p>
                        <h3 className='text-5xl lg:text-6xl font-bold text-white'>29.6 M</h3>
                        <p className='text-gray-300'>21% More Than Last Month</p>
                    </div>
                    <div className='text-center space-y-2'>
                        <p className='text-gray-300'>Total Reviews</p>
                        <h3 className='text-5xl lg:text-6xl font-bold text-white'>906k</h3>
                        <p className='text-gray-300'>41% More Than Last Month</p>
                    </div>
                    <div className='text-center space-y-2'>
                        <p className='text-gray-300'>Active Apps</p>
                        <h3 className='text-5xl lg:text-6xl font-bold text-white'>132+</h3>
                        <p className='text-gray-300'>31 More Will Launch</p>
                    </div>
                </div>
                </div>
            </div>
        </div>
    );
};

export default Banner;