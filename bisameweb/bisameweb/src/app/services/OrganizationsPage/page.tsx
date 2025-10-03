"use client";
import React from 'react';
import OrganizationsForm from '@/app/components/Forms/Services/Services/Others/Organizations/OrganizationsForm';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const OrganizationsPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <OrganizationsForm />
    </PostServiceFormProvider>
  );
};

export default OrganizationsPage;