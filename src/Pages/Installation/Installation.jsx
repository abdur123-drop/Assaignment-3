import React, { useEffect, useState } from 'react';
import './install.css'
import { getItemsFromLocalStorage } from '../../Component/localStorage/localStorage';
import SingleInstalled from './SingleInstalled';
import { RotateLoader } from 'react-spinners';
import {  toast, ToastContainer, Zoom } from 'react-toastify';
import {motion, AnimatePresence } from 'framer-motion';


const Installation = () => {
    const [filterData, setFilterData] = useState([])
    const [loading, setLoading] = useState(false)
    // const [buttonLoading, setButtonLoading] = useState(false)
    
    
    useEffect(()=>{
        setLoading(true)
         const installId = getItemsFromLocalStorage()
        fetch('/AppsData.json')
        .then(res=> res.json())
        .then(data=> {
            
        const filterDataAll = data.filter(data=> installId.includes(data.id) )
    setFilterData(filterDataAll)
    setLoading(false)
}
        )
     }, [])
        const handleChange = (e) =>{
        const innerText = e.target.innerText;
        if(innerText === 'High-Low'){
            setLoading(true)
            const sortData = [...filterData].sort((a, b)=> b.downloads - a.downloads)
            
            setTimeout(() => {
                setFilterData(sortData)
                setLoading(false)
            }, 600);
        }
        if(innerText === 'Low-High'){
            setLoading(true)
            const sortData = [...filterData].sort((a, b)=> a.downloads - b.downloads)
            setTimeout(() => {
                setFilterData(sortData)
                setLoading(false)
            }, 600);
        }
    }

    const handleStateChange = (id) =>{
        const filtData = filterData.filter(data=> data.id !== id)
        setFilterData(filtData)
        const findTitle = filterData.find(data=> data.id === id)
        toast.success(`(${findTitle.title}) Deleted`, {
            style:{
                color: 'red',
                fontWeight: 700
            },
position: "top-right",
autoClose: 3000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "light",
transition: Zoom,
});
    }

    
    

    return (
        <div className='max-w-11/12 mx-auto py-18'>
            <h1 className='text-4xl font-bold text-center'>Your Installed Apps</h1>
            <p className='font-medium text-gray-500 text-center mt-2 '>Explore All Trending Apps on the Market developed by us.</p>
            <div className='flex justify-between items-center mt-6 mb-12'>
                <h4 className='text-xl font-semibold'>({filterData.length}) Apps Found</h4>
                <div className="dropdown dropdown-bottom">
  <div tabIndex={0} role="button" className="btn m-1 bg-gray-200 border-2 border-gray-400 text-gray-500">Sort By Size ⬇️</div>
  <ul tabIndex="-1" className="dropdown-content menu bg-base-100 rounded-box z-1 w-35 p-2 shadow-sm font-medium">
    <li onClick={handleChange}><a>High-Low</a></li>
    <li onClick={handleChange}><a>Low-High</a></li>
  </ul>
</div>
            </div>
            <div>
                        {
                    loading ? <div className="flex items-center justify-center"><RotateLoader color="#8600da" loading /></div> : <div>{filterData.length > 0 ? <div>
                        <AnimatePresence>
                            {
                filterData.map(data=> (
                    <motion.div
                    key={data.id}
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 30 }}
      transition={{ duration: 0.4 }}
                    >
                        <SingleInstalled data={data} handleStateChange={handleStateChange} ></SingleInstalled>
                    </motion.div>
                ))
            }
                        </AnimatePresence>
                    </div> : <p className='text-lg font-medium text-center'> No apps have been installed yet</p>}</div>
                }
                
            </div>
            <ToastContainer />
        </div>
    );
};

export default Installation;