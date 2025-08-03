'use client';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { IoNotificationsOutline } from 'react-icons/io5';

const Navbar = () => {
  const [greeting, setGreeting] = useState('');
  const [name, setName] = useState('Ronak');
  const router = useRouter();

  useEffect(() => {
    const getGreeting = () => {
      const hour = new Date().getHours();

      if (hour >= 5 && hour < 12) {
        return 'Good Morning';
      } else if (hour >= 12 && hour < 17) {
        return 'Good Afternoon';
      } else if (hour >= 17 && hour < 21) {
        return 'Good Evening';
      } else {
        return 'Good Night';
      }
    };
    setGreeting(getGreeting());
  }, []);

  return (
    <div className="border-b sticky top-0 bg-white z-20">
      <div className="flex items-center justify-between py-4 px-4 md:px-8">
        <div className="flex items-center gap-4">
          <SidebarTrigger />
          <h2 className="font-semibold text-lg md:text-xl">
            {greeting} <span className="text-primary">{name}</span>
          </h2>
        </div>
        <div
          className="relative cursor-pointer"
          onClick={() => router.push('/dashboard/notifications')}
        >
          <IoNotificationsOutline size={20} />
          <span className="bg-primary absolute right-0 top-0 flex h-2 w-2 rounded-full">
            <span className="bg-primary absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"></span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
