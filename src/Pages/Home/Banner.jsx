import React from 'react';
import playStore from '../../assets/playStore.png'
import appStore from '../../assets/appStore.png'
// import heroIMG from '../../assets/hero.png'
import PhoneIMG from '../../assets/phone.png'
import firstIMG from '../../assets/first.png'
import secondIMG from '../../assets/second.png'
import thirdIMG from '../../assets/third.png'
import forthIMG from '../../assets/fourth.png'
import fivthIMG from '../../assets/fivth.png'
import sixthIMG from '../../assets/sixth.png'
import { motion, AnimatePresence } from 'framer-motion';

const floatAnim = (delay = 0) => ({
    animate: {
        y: [0, -16, 0],
        rotate: [0, 4, -4, 0],
    },
    transition: {
        duration: 3.5,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
    },
});

    const entrance = (delay = 0) => ({
    initial: { opacity: 0, scale: 0, rotate: -20 },
    animate: { opacity: 1, scale: 1, rotate: 0 },
    transition: {
        type: "spring",
        stiffness: 180,
        damping: 12,
        delay,
    },
});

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
            <AnimatePresence>
                <div className='relative'>
                <motion.img
                        className='w-60 md:w-80 lg:w-full'
                        src={PhoneIMG}
                        alt=""
                        initial={{ opacity: 0, y: 60 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    />

                    {/* Left icons */}
                    <motion.div
                        className='absolute top-10 md:top-14 lg:top-20 -left-20 md:-left-25 lg:-left-35'
                        {...entrance(0.1)}
                    >
                        <motion.img
                        className='w-14 md:w-16 lg:w-full'
                            src={firstIMG}
                            alt=""
                            animate={floatAnim(0).animate}
                            transition={floatAnim(0).transition}
                            whileHover={{ scale: 1.15 }}
                        />
                    </motion.div>

                    <motion.div
                        className='absolute top-30 md:top-40 lg:top-50 -left-28 md:-left-40 lg:-left-58'
                        {...entrance(0.3)}
                    >
                        <motion.img
                        className='w-14 md:w-16 lg:w-full'
                            src={secondIMG}
                            alt=""
                            animate={floatAnim(0.4).animate}
                            transition={floatAnim(0.4).transition}
                            whileHover={{ scale: 1.15 }}
                        />
                    </motion.div>

                    <motion.div
                        className='absolute top-54 md:top-70 lg:top-84 -left-30 md:-left-44 lg:-left-68'
                        {...entrance(0.5)}
                    >
                        <motion.img
                        className='w-14 md:w-16 lg:w-full'
                            src={thirdIMG}
                            alt=""
                            animate={floatAnim(0.8).animate}
                            transition={floatAnim(0.8).transition}
                            whileHover={{ scale: 1.15 }}
                        />
                    </motion.div>

                    {/* Right icons */}
                    <motion.div
                        className='absolute top-10 md:top-14 lg:top-20 -right-20 md:-right-25 lg:-right-35'
                        {...entrance(0.2)}
                    >
                        <motion.img
                        className='w-14 md:w-16 lg:w-full'
                            src={forthIMG}
                            alt=""
                            animate={floatAnim(0.2).animate}
                            transition={floatAnim(0.2).transition}
                            whileHover={{ scale: 1.15 }}
                        />
                    </motion.div>

                    <motion.div
                        className='absolute top-30 md:top-40 lg:top-50 -right-28 md:-right-40 lg:-right-58'
                        {...entrance(0.4)}
                    >
                        <motion.img
                        className='w-14 md:w-16 lg:w-full'
                            src={fivthIMG}
                            alt=""
                            animate={floatAnim(0.6).animate}
                            transition={floatAnim(0.6).transition}
                            whileHover={{ scale: 1.15 }}
                        />
                    </motion.div>

                    <motion.div
                        className='absolute top-54 md:top-70 lg:top-84 -right-30 md:-right-44 lg:-right-68'
                        {...entrance(0.6)}
                    >
                        <motion.img
                        className='w-14 md:w-16 lg:w-full'
                            src={sixthIMG}
                            alt=""
                            animate={floatAnim(1.0).animate}
                            transition={floatAnim(1.0).transition}
                            whileHover={{ scale: 1.15 }}
                        />
                    </motion.div>
            </div>
            </AnimatePresence>
            </div>
            <div className='bg-gradient-to-r from-[#632EE3] to-[#9F62F2] -mt-52 md:-mt-28 lg:-mt-2 py-14 '>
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