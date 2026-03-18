import React, { Suspense } from 'react';
import { useLoaderData, useParams } from 'react-router';
import SingleDetails from './SingleDetails';

const AppDetails = () => {
    const appsData = useLoaderData();
    const { userId } = useParams();
    const parseId = parseInt(userId);

    const findData = appsData.find(data => data.id === parseId);

    if (!findData) {
        return <p className="text-center">App not found</p>;
    }

    return (
        <div className='max-w-11/12 mx-auto py-18'>
            <SingleDetails findData={findData} />
        </div>
    );
};

export default AppDetails;