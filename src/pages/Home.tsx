import Hero from '../components/sections/Hero'
import ProblemSection from '../components/sections/ProblemSection'
import SolutionsSection from '../components/sections/SolutionsSection'
import FeaturedProject from '../components/sections/FeaturedProject'
import ExampleBusinesses from '../components/sections/ExampleBusinesses'
import HowItWorks from '../components/sections/HowItWorks'
import Pricing from '../components/sections/Pricing'
import Differentiators from '../components/sections/Differentiators'
import About from '../components/sections/About'
import CTA from '../components/sections/CTA'
import ContactForm from '../components/sections/ContactForm'

export default function Home() {
  return (
    <>
      <Hero />
      <ProblemSection />
      <SolutionsSection />
      <FeaturedProject />
      <ExampleBusinesses />
      <HowItWorks />
      <Pricing />
      <Differentiators />
      <About />
      <CTA />
      <ContactForm />
    </>
  )
}
