import React, { use, useState } from 'react';
import SingleAppsData from './SingleAppsData';
import notFoundPng from '../../assets/App-Error.png'
import { RotateLoader } from 'react-spinners';

const Apps = ({appsPromise}) => {
    const [searchItem, setSearchItem] = useState('')
    const [loading, setLoading] = useState(false)
    const appsData = use(appsPromise)

    function handleSerach(e){
        setLoading(true)
        const searchResult = e.target.value;
        setSearchItem(searchResult)

        setTimeout(() => {
                setLoading(false)
        }, 300);
    }

    const filterBySearch = appsData.filter(item=> {
        if(searchItem === ''){
            return item
        }
        else if(item.title.toLowerCase().includes(searchItem.toLowerCase())){
            return item
        }
        else{
            return null
        }
    })
    return (
        <div className='max-w-11/12 mx-auto py-18'> 

            <h1 className='text-4xl font-bold text-center'>Our All Application</h1>
            <p className='font-medium text-gray-500 text-center mt-2 '>Explore All Apps Market Developed by us.We Code For Millions.</p>
            <div className='flex justify-between items-center mt-6 mb-12'>
                <h4 className='text-xl font-semibold'>({filterBySearch.length}) Apps Found</h4>
                <label className="input">
  <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <g
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="2.5"
      fill="none"
      stroke="currentColor"
    >
      <circle cx="11" cy="11" r="8"></circle>
      <path d="m21 21-4.3-4.3"></path>
    </g>
  </svg>
  <input type="search" onChange={handleSerach} required placeholder="Search" />
</label>
            </div>
            {
                loading ? <div className="flex items-center justify-center"><RotateLoader color="#8600da" loading /></div> :
                <div>
                    {
                filterBySearch.length > 0 ? <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 '>
            {
                filterBySearch.map(data=> <SingleAppsData key={data.id} details={data}></SingleAppsData>)
            }
        </div> : <div className='flex flex-col items-center justify-center'>
            <img src={notFoundPng} alt="" />
            <h5 className='text-2xl font-bold'>Opps! Apps Not Found</h5>
        </div>
            }
                </div>
            }
        </div>
    );
};

export default Apps;