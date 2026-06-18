import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar/Navbar';
import { Hero } from './components/Hero/Hero';
import { WorkshopDetails } from './components/WorkshopDetails/WorkshopDetails';
import { LearningOutcomes } from './components/LearningOutcomes/LearningOutcomes';
import { FAQ } from './components/FAQ/FAQ';
import { RegistrationForm } from './components/RegistrationForm/RegistrationForm';
import { Footer } from './components/Footer/Footer';
import { HeroSkeleton } from './components/ui/Skeleton';
import { CardSkeleton } from './components/ui/Skeleton';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  // Simulate initial content load for skeleton demo
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Navbar />

      {isLoading ? (
        <>
          <HeroSkeleton />
          <div className="mx-auto grid max-w-7xl gap-5 px-4 py-20 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        </>
      ) : (
        <main>
          <Hero />
          <WorkshopDetails />
          <LearningOutcomes />
          <FAQ />
          <RegistrationForm />
        </main>
      )}

      <Footer />
    </>
  );
}
