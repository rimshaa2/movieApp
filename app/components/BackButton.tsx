'use client';

import { useRouter } from 'next/navigation';
import { IoArrowBackOutline } from 'react-icons/io5'; 

const BackButton = () => {
  const router = useRouter();

  const handleGoBack = () => {
    router.back();
  };

  return (
    <button
      type="button"
      onClick={handleGoBack}
      className="flex items-center space-x-1 text-gray-500 hover:text-gray-700" 
    >
      <IoArrowBackOutline className="h-5 w-5" /> 
      
    </button>
  );
};

export default BackButton;
