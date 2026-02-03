
import React from 'react';

const ProfilePage = async ({ params }: { params: { id: string } }) => {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center">
      <h1>Profile</h1>
      <p className="text-4xl">Profile Page {params.id}</p>
    </div>
  );
};

export default ProfilePage;


