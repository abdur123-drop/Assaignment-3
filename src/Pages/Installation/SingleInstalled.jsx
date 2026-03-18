import React, { useState } from 'react';
import downloadImage from '../../assets/icon-downloads.png'
import ratingImage from '../../assets/icon-ratings.png'
import { ClipLoader } from 'react-spinners';
import { getItemsFromLocalStorage } from '../../Component/localStorage/localStorage';

const SingleInstalled = ({data, handleStateChange}) => {
    const {image, title, downloads, size, ratingAvg, id} = data;
    const [buttonLoading, setButtonLoading] = useState(false)

   

    const removeItemsFromLocalStorage = (id) =>{
        const localStorageData = getItemsFromLocalStorage()
    const filtData = localStorageData.filter(data=> data !== id)
    localStorage.setItem('apps', JSON.stringify(filtData))
    }

     const handleDeleteButton = (id) =>{
        setButtonLoading(true)
        
        
        setTimeout(() => {
                setButtonLoading(false)
                
                removeItemsFromLocalStorage(id)
                handleStateChange(id)
              
        }, 1000);

    }



    return (
        <div className='mb-4'>
            <div className="flex items-center justify-between gap-4 bg-white border border-gray-200 rounded-xl px-5 py-4">
      <div className="flex items-center gap-4">
        {/* App Icon */}
        <div className="w-13 h-13 rounded-lg bg-gray-100 border border-gray-200 flex-shrink-0">
          {image && <img src={image} alt={title} className="w-full h-full object-cover rounded-lg" />}
        </div>

        {/* Info */}
        <div>
          <p className="font-medium text-gray-900 mb-1">{title}</p>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <span className="flex items-center gap-1 text-green-600">
              <img className='w-4' src={downloadImage} alt="" /> {downloads}
            </span>
            <span className="flex items-center gap-1">
              <img className='w-4' src={ratingImage} alt="" /> <span className="text-orange-400 font-medium">{ratingAvg}</span>
            </span>
            <span>{size} MB</span>
          </div>
        </div>
      </div>

      {/* Button */}
     <button onClick={()=> handleDeleteButton(id)}
        className="bg-green-600 hover:bg-green-700 text-white text-sm font-medium px-5 py-3 rounded-lg flex-shrink-0 cursor-pointer"
      >
        {buttonLoading ? <ClipLoader size={16} color="#ffffff" loading />: 'Uninstall'}
      </button>
     
    </div>
        </div>
    
    );
};

export default SingleInstalled;