import React from 'react';
import img from '../../../assets/profile-circle-svgrepo-com.png';
import imgz from '../../../assets/inbox.png';

import DisName from './Profile/components/DisName';
import ContactMethod from './Profile/components/ContactMethod';
import Status from './Profile/components/Status';
import PronounsComponent from './Profile/components/PronounsComponent';
import Timezone from './Profile/components/Timezone';
import LegalName from './Profile/components/LegalName';
import DateOfBirth from './Profile/components/DateOfBirth';
import PhoneNumber from './Profile/components/PhoneNumber';
import Address from './Profile/components/Address';

const Profile = () => {
  return (
    <div className="bg-[rgb(6,27,9)] min-h-screen absolute left-85 text-white p-6">

      {/* Header */}
      <div className='flex items-center justify-between mb-6'>
        <h1 className="text-xl font-semibold">Profile</h1>

        <div className="flex items-center gap-4">
          <svg className='' width="25px" height="25px" viewBox="0 0 24 24">
            <path
              fill="#9d9b9b"
              d="M10 2a8 8 0 105.293 14.293l4.707 4.707 1.414-1.414-4.707-4.707A8 8 0 0010 2zm0 2a6 6 0 110 12 6 6 0 010-12z"
            />
          </svg>

          <img src={imgz} alt="inbox" className='w-10 h-10 rounded-full' />
        </div>
      </div>

      {/* Profile Card */}
      <div className='bg-[#0b2a1f] rounded-2xl p-5 mb-6 w-175'>
        <h1 className='text-[16px] mb-1 font-bold'>Public</h1>
        <p className='text-gray-400 text-[15px] mb-4'>
          These details are displayed on your public profile. Anyone can see them.
        </p>

        <img src={img} alt="profile" className='h-24 w-24 rounded-full' />

        {/* Public Info */}
        <div className="mt-4">
          <DisName />
          <ContactMethod />
          <Status />
          <PronounsComponent />
          <Timezone />
        </div>
      </div>

      {/* Private Section */}
      <div className='bg-[#0b2a1f] rounded-2xl p-5 w-175 h-95'>
        <h1 className='text-[16px] mb-1 font-bold'>Private</h1>
        <p className='text-gray-400 text-[15px] mb-4'>
          These details are used for travel and payments.
        </p>
        <LegalName />
        <DateOfBirth />
        <PhoneNumber />
        <Address />
      </div>

    </div>
  );
};

export default Profile;