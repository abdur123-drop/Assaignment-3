import React from 'react';

import SingleHomeData from './SingleHomeData';

const TrendingApps = ({appDetails}) => {
    return (
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-11/12 mx-auto'>
            {
                appDetails.map(details=>   <SingleHomeData key={details.id} details={details}></SingleHomeData> )
            }
        </div>
    );
};

export default TrendingApps;