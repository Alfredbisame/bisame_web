"use client";
import React from 'react';
import NetworkingServerConfiguration from '@/app/components/Forms/Services/Services/ITServices/NetworkingServerConfiguration/NetworkingServerConfiguration';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const NetworkingServerConfigurationPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <NetworkingServerConfiguration />
    </PostServiceFormProvider>
  );
};

export default NetworkingServerConfigurationPage;