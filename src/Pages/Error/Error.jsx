import React from 'react';
import errorPhoto from '../../assets/error-404.png'

const Error = () => {
    return (
        <div className='max-w-11/12 mx-auto flex flex-col items-center justify-center'>
            <img src={errorPhoto} alt="" />
            <h5 className='text-4xl font-bold'>Opps, page not found!</h5>
            <p className=' text-gray-400 mt-4'>The Page You are Looking For is Not Available</p>
        </div>
    );
};

export default Error;