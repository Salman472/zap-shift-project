import React from 'react';
import loge from '../../assets/logo.png'
const Logo = () => {
    return (
        <div className='flex items-end'>
            <img src={loge} alt="" />
            <h1 className='text-3xl font-extrabold -ml-2'>ZapShift</h1>
        </div>
    );
};

export default Logo;