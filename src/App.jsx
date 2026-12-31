
// App.jsx
import './App.css';
import ProfileCard from './components/ProileCard'
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FeatureCard from './components/FeatureCard';

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className='flex-1 p-6'>
        {/* flex-1 = makes sure to grow and fills the remaining space in the content area*/}
        <div className='flex items-center justify-center py-8'>
          <ProfileCard />
        </div>
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <FeatureCard title="HTML & CSS" 
              description="Building Structured, styled web pages" level="Advanced"></FeatureCard>
            <FeatureCard title="Javascript" 
              description="Adding Onteractivity and Logic" level="Intermediate"></FeatureCard>
            <FeatureCard title="React" 
              description="Creating dynamic UI" level="Beginner"></FeatureCard>
        </section>
      </main>
      <Footer/>
    </div>
  )
}

export default App