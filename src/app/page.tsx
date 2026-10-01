'use client';

import { useState } from 'react';
import ArrivalLoader from '@/components/ArrivalLoader';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import EditorialStory from '@/components/EditorialStory';
import FeaturedCollection from '@/components/FeaturedCollection';
import Lifestyle from '@/components/Lifestyle';
import Philosophy from '@/components/Philosophy';
import InteractiveGallery from '@/components/InteractiveGallery';
import FeaturedProjects from '@/components/FeaturedProjects';
import Testimonials from '@/components/Testimonials';
import ConsultationForm from '@/components/ConsultationForm';
import Footer from '@/components/Footer';

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <ArrivalLoader onComplete={() => setLoading(false)} />
      {!loading && (
        <main className="relative min-h-screen bg-ivory">
          <Navbar />
          <Hero />
          <EditorialStory />
          <FeaturedCollection />
          <Lifestyle />
          <Philosophy />
          <InteractiveGallery />
          <FeaturedProjects />
          <Testimonials />
          <ConsultationForm />
          <Footer />
        </main>
      )}
    </>
  );
}
