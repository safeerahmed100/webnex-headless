import React from "react";
import WebsiteDesignDark from "../templates/WebsiteDesignDark";
import MobileAppDevelopmentDark from "../templates/MobileAppDevelopmentDark";
import LogoDesignDark from "../templates/LogoDesignDark";
import SEODark from "../templates/SEODark";
import SocialMediaDark from "../templates/SocialMediaDark";
import EcommerceDark from "../templates/EcommerceDark";
import WebsiteDevelopment from "../templates/WebsiteDevelopment";
import AppDevelopment from "../templates/AppDevelopment";
import LogoDesign from "../templates/LogoDesign";
import SocialMedia from "../templates/SocialMedia";
import SEO from "../templates/SEO";

// Full dictionary of newsletter copy and images for all services
const newslettersData = {
  "website-development": {
    theme: "light",
    title1: "Make A Strong First Impression",
    desc1:
      "Your website is often the first place potential customers learn about your business. A modern, responsive, and professionally designed website builds credibility from the very first visit. On the other hand, an outdated or slow website can cause visitors to leave before they ever discover what you have to offer.",
    img1: "/Images/newsletter-laptop-1.png",
    btnText1: "Our Portfolio",
    btnLink1: "/portfolio",

    title2: "Design That Delivers Results",
    desc2:
      "An effective website should do more than look great. It should load quickly, work seamlessly on every device, provide an intuitive user experience, and make it easy for visitors to contact you or purchase your products and services. Every element should be designed with your business goals in mind.",
    img2: "/Images/newsletter-laptop-2.png",
    btnText2: "Our Packages",
    btnLink2: "/packages",

    title3: "Build For Long-Term Success",
    desc3:
      "At Webnex Designs, we create custom websites that combine attractive design with powerful functionality. Whether you need a business website, an eCommerce store, a complete redesign, or ongoing website maintenance, our experienced team delivers solutions that help businesses grow online. Reply to this email to schedule a complimentary consultation and discover how we can bring your vision to life.",
    img3: "/Images/newsletter-laptop-3.png",
    btnText3: "Contact Us",
    btnLink3: "/contact-us",
    metaTitle: "Website Design & Development",
    metaDesc:
      "Explore our specialized website development solutions. Custom design, premium development, and result-oriented digital marketing.",
  },
  "website-design-dark": {
    theme: "dark",
    layout: "figma-dark",
    title1: "Designed to Impress, Built to Perform",
    desc1:
      "Your website is often the first impression customers have of your brand, and first impressions matter more than ever in today's fast-paced digital world. We design clean, modern, and responsive websites that not only look great but load fast and work flawlessly across every device, from desktops to tablets to smartphones. Every element, from typography to spacing, is carefully considered to create a smooth, professional experience for your visitors.",
    img1: "/Images/73bb43e718341bd0ffb58928ef88b07ddceecaa5.png",
    btnText1: "Our Portfolio",
    btnLink1: "/portfolio",

    title2: "Tailored to Your Brand's Identity",
    desc2:
      "No cookie-cutter templates here. Every website we build is custom-crafted to reflect your brand's personality, values, and goals, ensuring a consistent experience that resonates with your audience. We take the time to understand your business, your industry, and your customers before writing a single line of code, so the final product feels authentically yours rather than a generic, one-size-fits-all solution.",
    img2: "/Images/de152444beae530ea871c2bdd1606c632e4b77f3.png",
    btnText2: "Our Packages",
    btnLink2: "/packages",

    title3: "Built for Conversions",
    desc3:
      "A beautiful website means nothing if it doesn't convert visitors into customers. We focus on strategic layouts, clear calls-to-action, and seamless user journeys that turn clicks into loyal clients. Beyond aesthetics, we prioritize page speed, intuitive navigation, and mobile-first design principles, because every second of load time and every extra click can mean the difference between a sale and a lost opportunity.",
    img3: "/Images/2ddaa135fb9c942704a5b586af392a3a22308f2c.png",
    btnText3: "Contact Us",
    btnLink3: "/contact-us",
    metaTitle: "Website Design (Dark Edition)",
    metaDesc:
      "Designed to impress, built to perform. High-converting dark edition email newsletter template.",
  },
  "app-development-dark": {
    theme: "dark",
    layout: "figma-dark",
    title1: "Apps That Users Love",
    desc1:
      "We design and develop intuitive, high-performing mobile apps for iOS and Android that keep users engaged and coming back for more. From the very first tap, we focus on smooth navigation, engaging visuals, and thoughtful interactions that make your app feel effortless to use, encouraging higher retention and better reviews on the App Store and Google Play.",
    img1: "/Images/e9cfa9df6bde6045f71043f11a05c564c0961eb9.png",
    btnText1: "Our Portfolio",
    btnLink1: "/portfolio",

    title2: "Seamless Functionality Across Devices",
    desc2:
      "Our development process ensures your app runs smoothly, whether it's on the latest smartphone or an older model, giving every user a consistent and reliable experience. We rigorously test across screen sizes, operating systems, and network conditions, so your users never encounter frustrating bugs, crashes, or slowdowns, regardless of the device they're using.",
    img2: "/Images/16143543b205c0ae2e20f02a19965d7ea3d16d6c.png",
    btnText2: "Get A Free Quote",
    btnLink2: "/mobile-app-brief-form",

    title3: "Scalable Solutions For Growing Businesses",
    desc3:
      "As your business grows, your app should grow with it. We build with scalability in mind, so adding new features or handling increased traffic is never a bottleneck. Whether you're launching an MVP to test the market or expanding a well-established app to new regions and user bases, our flexible architecture ensures your app keeps performing reliably at every stage of growth.",
    img3: "/Images/820e75cdf9c96649686172f3f1ee998447f26723.png",
    btnText3: "Contact Us",
    btnLink3: "/contact-us",
    metaTitle: "Mobile App Development (Dark Edition)",
    metaDesc:
      "Apps that users love. High-converting dark edition email template for mobile app development.",
  },
  "logo-design-dark": {
    theme: "dark",
    layout: "figma-dark",
    title1: "Your Brand's First Impression",
    desc1:
      "A logo is often the first thing people notice about your brand, and it plays a huge role in shaping how customers perceive you before they even read a word of your content. We create memorable, meaningful logos that instantly communicate who you are and what you stand for, drawing on color psychology, typography, and symbolism to craft a mark that truly represents your brand story.",
    img1: "/Images/19368b52ef9e7b97fad912bf9924d7d6857a6882.png",
    btnText1: "Our Portfolio",
    btnLink1: "/portfolio",

    title2: "Timeless Yet Modern Design",
    desc2:
      "We blend contemporary design trends with timeless principles to ensure your logo looks fresh today and still feels relevant years down the road. Rather than chasing fleeting trends that quickly go out of style, we design with longevity in mind, so you won't need to rebrand every couple of years just to keep up with changing tastes.",
    img2: "/Images/54b5c6b0e2ef3f4e4653693c6a5f0551de9d3097.png",
    btnText2: "Our Packages",
    btnLink2: "/packages",

    title3: "Versatile Across Every Platform",
    desc3:
      "From business cards to billboards, your logo needs to work everywhere. We design with versatility in mind, ensuring it looks sharp across all mediums and sizes, whether it's a tiny app icon, a large storefront sign, or a social media profile picture. We also provide multiple file formats and color variations, so you're always equipped for print, digital, and everything in between.",
    img3: "/Images/e1cdf6eb670b9c064ee6a1d68f8f73028000a0d8.png",
    btnText3: "Contact Us",
    btnLink3: "/contact-us",
    metaTitle: "Custom Logo Design (Dark Edition)",
    metaDesc:
      "Your brand's first impression. High-converting dark edition email newsletter template for logo design & branding.",
  },
  "seo-dark": {
    theme: "dark",
    layout: "figma-dark",
    title1: "Get Found By The Right Customers",
    desc1:
      "Great content means nothing if no one sees it. Our SEO strategies help your website rank higher on search engines so potential customers can find you when it matters most, exactly at the moment they're searching for the products or services you offer. We optimize everything from on-page content to technical site structure, ensuring search engines can easily crawl, understand, and rank your pages.",
    img1: "/Images/9464ce6b4735af8bb0247480cc4b625975605b91.png",
    btnText1: "Explore Our Services",
    btnLink1: "/services/seo",

    title2: "Data-Driven Strategies",
    desc2:
      "We don't guess — we analyze. Using keyword research, competitor analysis, and performance tracking, we craft SEO strategies backed by real data and measurable results. Every recommendation we make is grounded in solid research, so you can trust that your marketing budget is being invested where it will actually move the needle, not wasted on outdated tactics.",
    img2: "/Images/ede62b690e7e94b81679810f322c0ab0e8d01648.png",
    btnText2: "Our Packages",
    btnLink2: "/packages",

    title3: "Long-Term, Sustainable Growth",
    desc3:
      'Unlike quick fixes that fade, our SEO practices focus on sustainable, long-term growth, building your online authority and driving consistent organic traffic over time. We follow ethical, search-engine approved practices (often called "white-hat SEO") that protect your site from penalties while steadily improving your rankings, meaning the results you see today keep compounding well into the future.',
    img3: "/Images/2a087ebb79be47c4e3b79bd6bc248f1640780c90.png",
    btnText3: "Contact Us",
    btnLink3: "/contact-us",
    metaTitle: "SEO Search Engine Optimization (Dark Edition)",
    metaDesc:
      "Get found by the right customers. High-converting dark edition email template for search engine optimization.",
  },
  "social-media-dark": {
    theme: "dark",
    layout: "figma-dark",
    title1: "Build A Loyal Community",
    desc1:
      "We help you connect with your audience through engaging content, consistent posting, and authentic interactions that turn followers into loyal brand advocates. Social media is no longer just about broadcasting, it's about building real relationships, and we help you show up consistently with a voice and personality that keeps your community coming back.",
    img1: "/Images/handImage.png",
    btnText1: "Explore Our Services",
    btnLink1: "/services/digital-marketing",

    title2: "Strategic Content That Converts",
    desc2:
      "Every post has a purpose. We craft content strategies aligned with your business goals, driving awareness, engagement, and ultimately, conversions. From eye-catching graphics to short-form video and compelling captions, we design content calendars that keep your brand top of mind while guiding followers naturally toward becoming paying customers.",
    img2: "/Images/360936ca175b5b2da0614a7c98dd4c05d6a23412.png",
    btnText2: "Our Packages",
    btnLink2: "/packages",

    title3: "Data-Backed Campaigns",
    desc3:
      "From ad targeting to performance analytics, we use insights and metrics to continuously refine your social media campaigns for maximum ROI. We monitor what's working and what isn't in real time, adjusting targeting, creative, and budget allocation on the fly so every dollar you spend is working as hard as possible to grow your business.",
    img3: "/Images/f82c48eadb6f08d52c6dc9051385ffda36daf4a3.png",
    btnText3: "Contact Us",
    btnLink3: "/contact-us",
    metaTitle: "Social Media Marketing (Dark Edition)",
    metaDesc:
      "Build a loyal community. High-converting dark edition email template for social media marketing.",
  },
  "ecommerce-dark": {
    theme: "dark",
    layout: "figma-dark",
    title1: "Your Website Is Either Making You Money Or Costing You Sales",
    desc1:
      "We help you connect with your audience through engaging content, consistent posting, and authentic interactions that turn followers into loyal brand advocates. Social media is no longer just about broadcasting, it's about building real relationships, and we help you show up consistently with a voice and personality that keeps your community coming back.",
    img1: "/Images/027684f83b4e16073086f8be913c46ae3b64a782.png",
    btnText1: "Explore Our Services",
    btnLink1: "/services/ecommerce",

    title2: "Built To Sell, Not Just To Look Pretty",
    desc2:
      "A beautiful website means nothing if it doesn't drive sales. That's why our design process starts with your customer's journey, from the moment they land on your homepage to the second they hit \"complete purchase.\" We craft mobile optimized, lightning fast storefronts with intuitive navigation, persuasive product pages, and frictionless checkout experiences. Whether you're on Shopify, WooCommerce, or a custom platform, we design every element to reduce cart abandonment and maximize conversions.",
    img2: "/Images/fcd143107ddaa19281401ca51f596ea48b87acf7.png",
    btnText2: "Our Packages",
    btnLink2: "/packages",

    title3: "Your Brand, Elevated: Launch Ready In Weeks",
    desc3:
      "You don't need to compromise between speed and quality. Our team combines strategic design with technical precision to deliver a fully custom ecommerce website that reflects your brand and performs under pressure, from launch day through your biggest sales seasons. No templates, no cookie cutter designs, just a store built specifically to grow with your business. Let Webnex Designs turn your online store into your hardest working sales channel.",
    img3: "/Images/bc381cd6890624d76a4438849abfa616f7f8b55f.png",
    btnText3: "Contact Us",
    btnLink3: "/contact-us",
    metaTitle: "E-Commerce Website Development (Dark Edition)",
    metaDesc:
      "Built to sell, not just to look pretty. High-converting dark edition email template for e-commerce website development.",
  },
  "app-development": {
    theme: "dark",
    title1: "Bring Your Ideas To Life",
    desc1:
      "A mobile app is more than just a digital product. It is a powerful way to engage customers, streamline business operations, and create new revenue opportunities. Whether you are a startup with an innovative idea or an established business looking to expand your digital presence, the right mobile app can help you reach more customers and stay ahead of the competition.",
    img1: "/Website/WebnexDesignsAppDesignServices/Banner-01.png",
    btnText1: "Our Portfolio",
    btnLink1: "/portfolio",

    title2: "Built For Performance",
    desc2:
      "At Webnex Designs, we develop custom mobile applications for iOS and Android that are fast, secure, and user friendly. Our services include intuitive UI and UX design, robust backend development, API integration, cloud connectivity, and scalable architecture. Whether you need an eCommerce app, booking platform, healthcare solution, fintech application, or enterprise mobile application, we create solutions tailored to your unique business requirements.",
    img2: "/Website/WebnexDesignsAppDesignServices/reference-zonky-app-mockup.png",
    btnText2: "Get a quote",
    btnLink2: "/mobile-app-brief-form",

    title3: "Ready To Build Something Great",
    desc3:
      "Every successful mobile app begins with a clear vision and an experienced development team. From strategy and design to development, testing, deployment, and ongoing support, Webnex Designs is committed to delivering high quality applications that provide real value to your business and your users. Reply to this email to schedule a complimentary consultation and discover how we can turn your app idea into a successful digital solution.",
    img3: "/Website/WebnexDesignsAppDesignServices/Untitled-1.png",
    btnText3: "Contact Us",
    btnLink3: "/mobile-app-brief-form",
    metaTitle: "Mobile App Development & UI/UX Design",
    metaDesc:
      "Explore our premium mobile app development and UI/UX design solutions for iOS and Android.",
  },
  "logo-design": {
    theme: "dark",
    title1: "Build a Memorable Identity",
    desc1:
      "Your logo is the face of your business and one of the first things customers notice. A professionally designed logo communicates your brand's personality, builds credibility, and creates a lasting impression. Whether you are launching a new business or refreshing an existing brand, the right logo helps you stand out in a competitive market.",
    img1: "/Images/bdfb2da2e081a4d5de3bfb992f89c35042eae7a8.png",
    btnText1: "Our Portfolio",
    btnLink1: "/portfolio",

    title2: "Designed with Purpose",
    desc2:
      "At Webnex Designs, we create custom logos that are unique, timeless, and tailored to your brand. Our design process focuses on understanding your vision, industry, and target audience to develop concepts that reflect your business values. Every logo is crafted to look professional across websites, social media, business cards, packaging, signage, and other marketing materials.",
    img2: "/Images/aab09734e0962c76b0e8720f17d5b7c45083a5c2.png",
    btnText2: "Our Packages",
    btnLink2: "/packages",

    title3: "Strengthen Your Brand",
    desc3:
      "A great logo is the foundation of a strong brand identity. Our experienced designers work closely with you to refine every detail, ensuring your logo is versatile, scalable, and instantly recognizable. If you are ready to create a logo that represents your business with confidence and professionalism, reply to this email to schedule a complimentary consultation with our design team.",
    img3: "/Images/c7bd8dade65e2083f44d9819a3e695a16c404278.png",
    btnText3: "Contact Us",
    btnLink3: "/logo-brief-form",
    metaTitle: "Custom Logo Design & Branding",
    metaDesc:
      "Elevate your brand presence with custom, memorable logo designs and full branding identities.",
  },
  "social-media": {
    theme: "dark",
    title1: "Connect With Your Audience",
    desc1:
      "Social media is one of the most effective ways to build brand awareness, engage with customers, and grow your business. A consistent and professional presence across platforms helps establish trust, strengthen customer relationships, and keep your brand top of mind.",
    img1: "/Images/da7a0baa36c20fd90fb675ba58517b56ccaba2fe.png",
    btnText1: "Explore our services",
    btnLink1: "/services/digital-marketing",

    title2: "Content That Makes an Impact",
    desc2:
      "At Webnex Designs, we create engaging social media strategies tailored to your business goals. From eye catching graphics and compelling content to post scheduling, profile optimization, and audience engagement, we help your brand maintain a strong and consistent presence across platforms such as Facebook, Instagram, LinkedIn, X, and TikTok.",
    img2: "/Images/9a86c6392087332303181690769903af50fa843f.png",
    btnText2: "Our Packages",
    btnLink2: "/packages",

    title3: "Grow With Confidence",
    desc3:
      "Successful social media marketing requires creativity, consistency, and a clear strategy. Our team works closely with you to develop campaigns that increase visibility, attract potential customers, and encourage meaningful engagement. Reply to this email to schedule a complimentary consultation and discover how Webnex Designs can help grow your brand through effective social media marketing.",
    img3: "/Images/1e36ccda4551a3bb98025af7bba5e0613a8b4ad3.png",
    btnText3: "Contact Us",
    btnLink3: "/contact-us",
    metaTitle: "Social Media Marketing",
    metaDesc:
      "Drive engagement and build brand awareness with tailored social media marketing campaigns.",
  },
  seo: {
    theme: "dark",
    title1: "Get Found Online",
    desc1:
      "A great website is only effective if people can find it. Search Engine Optimization helps your business appear in relevant search results, making it easier for potential customers to discover your products and services when they need them most.",
    img1: "/Images/9464ce6b4735af8bb0247480cc4b625975605b91.png",
    btnText1: "Explore our services",
    btnLink1: "/services/seo",

    title2: "Optimize For Success",
    desc2:
      "At Webnex Designs, we provide comprehensive SEO solutions designed to improve your website's visibility and performance. Our services include keyword research, on page optimization, technical SEO, content optimization, local SEO, link building, and performance monitoring. Every strategy is customized to help your business attract qualified traffic and achieve sustainable growth.",
    img2: "/Images/f6be840675e64549a88bdebb53ef8366fc87b524.png",
    btnText2: "Our Packages",
    btnLink2: "/packages",

    title3: "Grow With Confidence",
    desc3:
      "Successful social media marketing requires creativity, consistency, and a clear strategy. Our team works closely with you to develop campaigns that increase visibility, attract potential customers, and encourage meaningful engagement. Reply to this email to schedule a complimentary consultation and discover how Webnex Designs can help grow your brand through effective social media marketing.",
    img3: "/Images/1e36ccda4551a3bb98025af7bba5e0613a8b4ad3.png",
    btnText3: "Contact Us",
    btnLink3: "/contact-us",
    metaTitle: "Search Engine Optimization (SEO)",
    metaDesc:
      "Get found by qualified customers on Google. High-performance SEO strategies for sustainable business growth.",
  },
};

// Resolver helper to get newsletter data based on service slug
function getNewsletterData(service) {
  const slug = (service || "").toLowerCase();

  if (
    slug.includes("ecommerce-dark") ||
    slug.includes("e-commerce-dark") ||
    slug === "ecommerce-dark"
  ) {
    return newslettersData["ecommerce-dark"];
  }
  if (
    slug.includes("social-dark") ||
    slug.includes("social-media-dark") ||
    slug === "social-media-dark"
  ) {
    return newslettersData["social-media-dark"];
  }
  if (slug.includes("seo-dark") || slug.includes("search-dark")) {
    return newslettersData["seo-dark"];
  }
  if (
    slug.includes("logo-dark") ||
    slug.includes("logo-design-dark") ||
    slug === "logo-design-dark"
  ) {
    return newslettersData["logo-design-dark"];
  }
  if (
    slug.includes("app-dark") ||
    slug.includes("mobile-dark") ||
    slug.includes("app-development-dark") ||
    slug === "mobile-app-development"
  ) {
    return newslettersData["app-development-dark"];
  }
  if (slug.includes("dark") || slug.includes("website-design")) {
    return newslettersData["website-design-dark"];
  }
  if (slug.includes("app") || slug.includes("mobile")) {
    return newslettersData["app-development"];
  }
  if (slug.includes("logo") || slug.includes("brand")) {
    return newslettersData["logo-design"];
  }
  if (
    slug.includes("social") ||
    slug.includes("marketing") ||
    slug.includes("media") ||
    slug.includes("copywriting")
  ) {
    return newslettersData["social-media"];
  }
  if (slug.includes("seo") || slug.includes("search")) {
    return newslettersData["seo"];
  }

  // Default to website-development
  return newslettersData["website-development"];
}

// Build one static page per slug
export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = [
    ...Object.keys(newslettersData),
    // Extra URLs your resolver also handles
    "mobile-app-development",
    "website-design",
  ];
  return slugs.map((service) => ({ service }));
}

// Generate SEO Metadata dynamically
export async function generateMetadata({ params }) {
  const { service } = await params;
  const data = getNewsletterData(service);

  return {
    title: `${data.metaTitle} Email Template | Webnex Designs`,
    description: data.metaDesc,
    alternates: {
      canonical: `https://webnexdesigns.com/newsletter/${service}/`,
    },
  };
}

export default async function NewsletterServicePage({ params }) {
  const { service } = await params;
  const data = getNewsletterData(service);
  const slug = (service || "").toLowerCase();

  if (
    slug.includes("ecommerce-dark") ||
    slug.includes("e-commerce-dark") ||
    slug === "ecommerce-dark"
  ) {
    return <EcommerceDark initialData={data} />;
  }
  if (
    slug.includes("social-dark") ||
    slug.includes("social-media-dark") ||
    slug === "social-media-dark"
  ) {
    return <SocialMediaDark initialData={data} />;
  }
  if (slug.includes("seo-dark") || slug.includes("search-dark")) {
    return <SEODark initialData={data} />;
  }
  if (
    slug.includes("logo-dark") ||
    slug.includes("logo-design-dark") ||
    slug === "logo-design-dark"
  ) {
    return <LogoDesignDark initialData={data} />;
  }
  if (
    slug.includes("app-dark") ||
    slug.includes("mobile-dark") ||
    slug.includes("app-development-dark") ||
    slug === "mobile-app-development"
  ) {
    return <MobileAppDevelopmentDark initialData={data} />;
  }
  if (slug.includes("dark") || slug.includes("website-design")) {
    return <WebsiteDesignDark initialData={data} />;
  }
  if (slug.includes("app") || slug.includes("mobile")) {
    return <AppDevelopment initialData={data} />;
  }
  if (slug.includes("logo") || slug.includes("brand")) {
    return <LogoDesign initialData={data} />;
  }
  if (
    slug.includes("social") ||
    slug.includes("marketing") ||
    slug.includes("media") ||
    slug.includes("copywriting")
  ) {
    return <SocialMedia initialData={data} />;
  }
  if (slug.includes("seo") || slug.includes("search")) {
    return <SEO initialData={data} />;
  }

  return <WebsiteDevelopment initialData={data} />;
}
