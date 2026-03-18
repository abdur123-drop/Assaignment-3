import React, { useEffect, useState } from 'react';
import downloadPng from '../../assets/icon-downloads.png'
import ratingPng from '../../assets/icon-ratings.png'
import likePng from '../../assets/icon-review.png'
import { Bar, BarChart, CartesianGrid, Tooltip, XAxis, YAxis } from 'recharts';
import { getItemsFromLocalStorage, setItemsFromLocalStorage } from '../../Component/localStorage/localStorage';
import { toast, ToastContainer } from 'react-toastify';
import { ClipLoader } from 'react-spinners';



const SingleDetails = ({findData}) => {
    const [buttondisable, setButtondisable] = useState(false)
    const [loading, setLoading] = useState(false)
    const {image, title, companyName, description, reviews, ratingAvg, downloads, ratings, id, size} = findData;

    const handleInstalled = id =>{
        setLoading(true)
        
        setItemsFromLocalStorage(id)
        setButtondisable(true)
        setTimeout(() => {
            setLoading(false)
            toast('Successfully Installed')
        }, 1000);
    }
    useEffect(()=>{
        const storeIds = getItemsFromLocalStorage()
        if(storeIds.includes(id)){
           setButtondisable(true)
        }
    }, [id])

    return (
        <div>
            <div className='grid grid-cols-1 lg:grid-cols-3 gap-10'>
                <img className='lg:col-span-1 rounded-xl h-full' src={image} alt="" />
                <div className='lg:col-span-2'>
                    <h2 className='text-3xl font-semibold'>{title}</h2>
                    <p className='text-gray-600 font-semibold'>Developed by <span className='text-[#632EE3]'>{companyName}</span></p>
                    <hr className='my-5 text-gray-300 border-1'/>
                    <div className='flex items-center gap-20'>
                        <div>
                            <img src={downloadPng} alt="" />
                            <p className='mt-1'>Downloads</p>
                            <h5 className='text-3xl font-bold'>{downloads >= 1000000 ? `${Math.floor(downloads / 1000000)}M+` : `${downloads >= 1000 ? `${downloads / 1000}k+` : downloads}`}</h5>
                        </div>
                        <div>
                            <img src={ratingPng} alt="" />
                            <p className='mt-1'>Average Ratings</p>
                            <h5 className='text-3xl font-bold'>{ratingAvg}</h5>
                        </div>
                        <div>
                            <img src={likePng} alt="" />
                            <p className='mt-1'>Total Reviews</p>
                            <h5 className='text-3xl font-bold'>{reviews >= 1000000 ? `${Math.floor(reviews / 1000000)}M+` : `${reviews >= 1000 ? `${reviews / 1000}k+` : reviews}`}</h5>
                        </div>
                    </div>
                    <button disabled={buttondisable} onClick={()=> handleInstalled(id)} className={`btn mt-6 ${loading ? 'bg-[#00D390]' : `${buttondisable ? 'bg-gray-300' : 'bg-[#00D390]'}`}  text-white`}>{loading ? <ClipLoader size={16} color="#ffffff" loading /> : `${buttondisable ? 'Installed' : `Install Now (${size} MB)`}`}</button>
                </div>
            </div>
            <hr className='my-8 text-gray-300 border-1'/>
            <div className='lg:flex gap-4'>
                <div className=''>
                    <h3 className='font-semibold'>Ratings</h3>
                    <div className='flex items-center justify-center'>
                <BarChart width={600} height={300} data={[...ratings].reverse()} layout="vertical">
  <XAxis type="number" stroke="#f97316" />
  <YAxis type="category" dataKey="name" stroke="#f97316" width={50} />
  <Tooltip />
  <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
  <Bar dataKey="count" fill="#f97316" barSize={30} />
</BarChart>
            </div>
                </div>
            <hr className='my-8 text-gray-300 border-1'/>
            <div className='lg:border-l-2 lg:pl-3 lg:border-gray-300'>
                <h3 className='font-semibold'>Description</h3>
                <p className='text-gray-500 mt-2'>{description.slice(0, 500)}</p>
                <p className='text-gray-500 my-6'>{description.slice(500, 1000)}</p>
                <p className='text-gray-500 my-6'>{description.slice(1000, description.length)}</p>
            </div>
            </div>
            <ToastContainer />
        </div>
    );
};

export default SingleDetails;