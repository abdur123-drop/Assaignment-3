import React, { Suspense, useEffect, useState } from 'react';
import Banner from './Banner';
import TrendingApps from './TrendingApps';
import { Link } from 'react-router';
import { RotateLoader } from 'react-spinners';

const Home = () => {
    const [appDetails, setAppDetails] = useState([])
    const [loading, setLoading] = useState(true)


    useEffect(()=>{
        // setLoading(true)
        fetch('AppsData.json')
        .then(res=> res.json())
        .then(data=> {
            
            const eightData = data.sort((a, b)=> b.ratingAvg - a.ratingAvg).slice(0,8)
            setAppDetails(eightData)
            setLoading(false)
        })
    }, [])

    return (
        <div className='pb-20'>
            <Banner></Banner>
            <div className='mb-6 max-w-10/12 mx-auto'>
                <h2 className='text-4xl font-bold text-center'>Trending Apps</h2>
            <p className='text-center text-gray-600 font-medium'>Explore All Trending Apps on the Market developed by us</p>
            </div>
            {
                loading ? <div className="flex items-center justify-center"><RotateLoader color="#8600da" loading /></div> : <TrendingApps appDetails={appDetails}></TrendingApps>
            }
            <div className='max-w-11/12 mx-auto flex justify-center mt-8'>
                <Link to={'/apps'}><button className='btn bg-linear-to-r from-[#632EE3] to-[#9F62F2] text-white px-8'>Show All</button></Link>
            </div>
        </div>
    );
};

export default Home;