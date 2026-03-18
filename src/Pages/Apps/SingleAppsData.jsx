import React from 'react';
import { Link } from 'react-router';
import downloadIcon from '../../assets/icon-downloads.png'
import ratingIcon from '../../assets/icon-ratings.png'

const SingleAppsData = ({details}) => {
    return (
        <Link to={`/appDetails/${details.id}`}>
        <div className="card bg-base-100 shadow-sm">
  <figure>
    <img
      src={details.image}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h3>{details.title}</h3>
    <div className='flex items-center justify-between'>
        <div className='flex items-center gap-2'>
            <img className='w-4' src={downloadIcon} alt="" />
            <p className='text-[#00D390] font-semibold text-lg'>{details.downloads >= 1000000 ? `${Math.floor(details.downloads / 1000000)}M+` : `${details.downloads >= 1000 ? `${details.downloads / 1000}k+` : details.downloads}`}</p>
        </div>
        <div className='flex items-center gap-2'>
            <img className='w-4' src={ratingIcon} alt="" />
            <p className='text-orange-400 font-semibold text-lg'>{details.ratingAvg}</p>
        </div>
    </div>
  </div>
</div>
        </Link>
    );
};

export default SingleAppsData;