import CaseStudyCard from "./components/CaseStudyCard"
import Footer from "./components/Footer"
import HeroSection from "./components/HeroSection"
import Navbar from "./components/Navbar"
import Services from "./components/Services"
import image1 from "./assets/case_laptop.png"
import TechCards from "./components/TechCards"

import shopifyLogo from "./assets/shopify.png";
import magento from "./assets/magento.png";
import bigCommerce from "./assets/bigcommerce.png";
import WooCommerce from "./assets/woo-commerce.png";
import CustomCommerce from "./assets/CustomCommerce.png";
import Headless from "./assets/Headless.png";
import ProcessTabs from "./components/ProcessTabs"

import searchIcon from "./assets/search.png";
import designIcon from "./assets/design.png";
import WhyUs from "./components/WhyUs"


import responsiveIcon from "./assets/ResponsiveWebDesign.png";
import consultIcon from "./assets/Consultiveapproach.png";
import expertIcon from "./assets/Advice.png";
import conversionIcon from "./assets/BuildForConverstion.png";
import marketingIcon from "./assets/marketing.png";
import analysisIcon from "./assets/competive.png";
import FeaturedClients from "./components/FeaturedClients"

import auxible from "./assets/auxible.png";
import madfish from "./assets/madfish.png";
import slides from "./assets/slides.png";
import codepxl from "./assets/codepxl.png";
import hindware from "./assets/hindware.png";
import deloitte from "./assets/deloitte.png";
import usha from "./assets/usha.png";
import cronus from "./assets/cronus.png";
import havells from "./assets/havells.png";
import instacertify from "./assets/instacertify.png";

import ClientReviews from "./components/ClientReviews";
import ContactForm from "./components/ContactForm"

const reviews = [
  {
    logo: slides,
    name: "Anu Koteshwara",
    role: "Slides 365",
    text: "Extremely satisfied with the website developed by Kushel Digi Solutions..."
  },
  {
    logo: codepxl,
    name: "Ronnie Chatterjee",
    role: "Codepxl",
    text: "Their sleek design and intuitive navigation significantly improved engagement..."
  },
  {
    logo: madfish,
    name: "Matt Reeder",
    role: "Slide 365",
    text: "Amazing service, communication and results. Highly recommended..."
  }
];



const clients = [
  { name: "Auxible", logo: auxible },
  { name: "Madfish", logo: madfish },
  { name: "Slides", logo: slides },
  { name: "Codepxl", logo: codepxl },
  { name: "Hindware", logo: hindware },
  { name: "Deloitte", logo: deloitte },
  { name: "Usha", logo: usha },
  { name: "Cronus", logo: cronus },
  { name: "Havells", logo: havells },
  { name: "Instacertify", logo: instacertify }
];


const features = [
  { icon: responsiveIcon, title: "Responsive Web Design", description: "All sites are mobile-first and optimized for all screens." },
  { icon: consultIcon, title: "Consultative Approach", description: "We listen and build based on real business goals." },
  { icon: expertIcon, title: "Expert Advice", description: "20+ years of experience in e-commerce and digital business." },
  { icon: conversionIcon, title: "Built For Conversion", description: "We design websites that increase sales and engagement." },
  { icon: marketingIcon, title: "Marketing Strategies", description: "We help plan strategies and tools to boost audience reach." },
  { icon: analysisIcon, title: "Competitive Analysis", description: "We study the market and build solutions that outperform competitors." }
];

const steps = [
  {
    title: "Discovery Phase",
    icon: searchIcon,
    description:
      "A discovery phase helps align business goals, avoid mistakes and plan a smooth product development pipeline.Our experienced business analysts and software architects map user journeys, conduct technical analyses, and define requirements and project scope for precise cost estimation. After the discovery phase, you’ll receive a team composition plan, vision and scope document, technical and cost proposal with estimates, UX/UI prototype, and project plan based on your business objectives."
  },
  {
    title: "Strategy Phase",
    icon: designIcon,
    description:
      "We define roadmap, UX direction, tech stack and prepare business strategy."
  },
  {
    title: "Design Phase",
    icon: searchIcon,
    description: "UI/UX wireframes, visual SYSTEMS, prototypes and branding."
  },
  {
    title: "Development Phase",
    icon: searchIcon,
    description: "We develop scalable, fast and secure architecture and code."
  },
  {
    title: "Quality Assurance Phase",
    icon: searchIcon,
    description: "Automation, functional testing, security checks and QA reviews. Our experienced business analysts and software architects map user journeys, conduct technical analyses, and define requirements and project scope for precise cost estimation. After the discovery phase, you’ll receive a team composition plan, vision and scope document, technical and cost proposal with estimates, UX/UI prototype, and project plan based on your business objectives."
  },
  {
    title: "Launch & Support",
     icon: searchIcon,
    description: "Post launch monitoring, support and improvements."
  }
];

const App = () => {
  return (
    <>
    <Navbar/>
    <HeroSection/>
    <Services/>
    <CaseStudyCard
  title="2ndamendmentguns"
  tag="Store Design & Development"
  stats={[
    { value: "80%", label: "Increase in Sales" },
    { value: "120%", label: "Increase in Conversion Rate" },
    { value: "140%", label: "Increase in Order Value" }
  ]}
  image={image1}
/>  

 <TechCards
  items={[
    {
      name: "Shopify",
      logo:shopifyLogo,
      description:
        "Over 4.4M businesses thrive on Shopify. We build Shopify stores and apps that scale."
    },
    {
      name: "Magento",
      logo:magento,
      description:
        "Magento for enterprise-level brands ready to scale with custom solutions."
    },
    {
      name: "BigCommerce",
      logo:bigCommerce,
      description:
        "We build high-performance BigCommerce stores that convert and retain customers."
    },
    {
      name: "WooCommerce",
      logo:WooCommerce,
      description:
        "WooCommerce stores built with strategy, custom plugins, and optimized checkout flows."
    },
    {
      name: "Custom Commerce",
      logo: CustomCommerce,
      description:
        "Fully custom eCommerce frameworks for unique business needs and integrations."
    },
    {
      name: "Headless",
      logo: Headless,
      description:
        "Headless commerce solutions separating front-end experience from backend logic."
    }
  ]}
/> 

<ProcessTabs  steps={steps} />
<WhyUs titleHighlight="Kushel Digi Solutions" features={features} />

<FeaturedClients clients={clients} />
<ClientReviews highlight="Satisfied" reviews={reviews} />
<ContactForm/>
  <Footer/>
    </>
  )
}

export default App
