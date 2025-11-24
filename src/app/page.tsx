"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import AboutFeature from '@/components/sections/about/AboutFeature';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardThree from '@/components/sections/testimonial/TestimonialCardThree';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Leaf, Sparkles, Shield, Heart, CheckCircle, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="expand-hover"
      defaultTextAnimation="reveal-blur"
      borderRadius="soft"
      contentWidth="medium"
      sizing="small"
      background="plain"
      cardStyle="glass-elevated"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="layered"
      showBlurBottom={false}
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="MediCann"
          navItems={[
            { name: "Products", id: "products" },
            { name: "About", id: "about" },
            { name: "FAQ", id: "faq" },
            { name: "Testimonials", id: "testimonials" },
            { name: "Contact", id: "contact" }
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardCarousel
          title="Medical Cannabis Care You Can Trust"
          description="Premium medical-grade cannabis products prescribed by licensed professionals for therapeutic relief and wellness."
          tag="Medical Grade"
          tagIcon={Leaf}
          buttons={[
            { text: "Browse Products", href: "products" },
            { text: "Learn More", href: "about" }
          ]}
          mediaItems={[
            { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764009827524-rypwb8d5.jpg", imageAlt: "Medical cannabis strain" },
            { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764009829083-v86zlbb9.jpg", imageAlt: "Premium cannabis flower" },
            { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764009830140-0cclo8m0.jpg", imageAlt: "CBD oil extraction" },
            { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764009831545-vj891kx7.jpg", imageAlt: "Medical cannabis buds" },
            { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764009832928-coksc3v7.jpg", imageAlt: "Organic cannabis plant" },
            { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764009833976-kmsl70tw.jpg", imageAlt: "Dried medical cannabis" }
          ]}
          ariaLabel="Medical cannabis hero section with product showcase"
        />
      </div>

      <div id="about" data-section="about">
        <AboutFeature
          title="Committed to Your Health and Wellness. Every product is carefully selected and tested to ensure the highest standards of quality, safety, and medical efficacy for our patients."
          features={[
            { icon: Shield, title: "Licensed & Regulated", description: "All products comply with state medical cannabis regulations and undergo rigorous third-party testing for purity and potency." },
            { icon: Heart, title: "Patient Care First", description: "Our knowledgeable staff provides personalized guidance and support to help you find the right treatment for your specific needs." },
            { icon: Leaf, title: "Premium Quality", description: "We partner with certified growers who use sustainable practices to produce the finest medical cannabis available." },
            { icon: CheckCircle, title: "Full Transparency", description: "Every product includes complete lab testing results, strain information, and detailed guidance for safe and effective use." }
          ]}
          ariaLabel="About our medical cannabis services"
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardTwo
          title="Our Medical Cannabis Products"
          description="Explore our carefully curated selection of premium medical-grade cannabis strains and products."
          tag="Popular Strains"
          tagIcon={Sparkles}
          textboxLayout="default"
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          products={[
            {
              id: "1",
              brand: "MediCann",
              name: "Golden Sativa",
              price: "$180.00",
              rating: 5,
              reviewCount: "342",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764009835033-rjvnv840.jpg",
              imageAlt: "Golden Sativa strain"
            },
            {
              id: "2",
              brand: "MediCann",
              name: "Calm Indica",
              price: "$185.00",
              rating: 5,
              reviewCount: "298",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764009836105-bwqf3ht9.jpg",
              imageAlt: "Calm Indica strain"
            },
            {
              id: "3",
              brand: "MediCann",
              name: "Balance Hybrid",
              price: "$175.00",
              rating: 5,
              reviewCount: "215",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764009836991-kswk3jne.jpg",
              imageAlt: "Balance Hybrid strain"
            },
            {
              id: "4",
              brand: "MediCann",
              name: "Relief Oil",
              price: "$120.00",
              rating: 5,
              reviewCount: "401",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764009838169-z5hxgoj1.jpg",
              imageAlt: "Relief CBD oil"
            }
          ]}
          ariaLabel="Medical cannabis products catalog"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardThree
          title="Patient Success Stories"
          description="Real testimonials from our patients who have found relief and improved quality of life through our medical cannabis products."
          tag="Patient Feedback"
          tagIcon={Star}
          textboxLayout="default"
          animationType="blur-reveal"
          testimonials={[
            {
              id: "1",
              name: "Sarah Johnson",
              handle: "@sarahj_wellness",
              testimonial: "MediCann has transformed my chronic pain management. The quality and consistency are unmatched. Highly recommended for anyone seeking medical relief.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764009839263-lfu0002z.jpg",
              imageAlt: "Sarah Johnson"
            },
            {
              id: "2",
              name: "Michael Chen",
              handle: "@michael_relief",
              testimonial: "The staff's knowledge and professionalism made all the difference. They guided me through the entire process and found the perfect strain for my needs.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764009840337-m2q82pf1.jpg",
              imageAlt: "Michael Chen"
            },
            {
              id: "3",
              name: "Emily Rodriguez",
              handle: "@emily_wellness",
              testimonial: "Finally found a dispensary that takes medical care seriously. Every product is properly tested and the results speak for themselves.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764009841322-2gpch73q.jpg",
              imageAlt: "Emily Rodriguez"
            },
            {
              id: "4",
              name: "David Kim",
              handle: "@david_health",
              testimonial: "Exceptional quality and genuine care for patients. MediCann is my trusted partner in managing my medical condition effectively.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764009842559-e3mge1sk.jpg",
              imageAlt: "David Kim"
            },
            {
              id: "5",
              name: "Jennifer White",
              handle: "@jen_relief",
              testimonial: "The transparency and honesty about each product is refreshing. I always know exactly what I'm getting and why it's the right choice for me.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764009843510-v3dvki07.jpg",
              imageAlt: "Jennifer White"
            },
            {
              id: "6",
              name: "Robert Taylor",
              handle: "@robert_wellness",
              testimonial: "Outstanding service from knowledgeable professionals. MediCann's commitment to patient care and product quality is truly exceptional.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764009844547-chdunkj7.jpg",
              imageAlt: "Robert Taylor"
            }
          ]}
          ariaLabel="Patient testimonials section"
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqDouble
          title="Frequently Asked Questions"
          description="Everything you need to know about our medical cannabis products and services."
          tag="Help & Support"
          textboxLayout="default"
          animationType="smooth"
          showCard={true}
          faqs={[
            {
              id: "1",
              title: "Do I need a medical card to purchase?",
              content: "Yes, a valid medical marijuana card issued by your state is required for all purchases. We verify all credentials before dispensing products."
            },
            {
              id: "2",
              title: "What strains are best for pain relief?",
              content: "Indica strains and balanced hybrids are typically recommended for pain management. Our staff can provide personalized recommendations based on your specific condition."
            },
            {
              id: "3",
              title: "How are your products tested?",
              content: "All products undergo third-party laboratory testing for potency, purity, and contaminants. Results are available for every product."
            },
            {
              id: "4",
              title: "What is the shelf life of cannabis products?",
              content: "Properly stored cannabis maintains quality for 6-12 months. We recommend storing in a cool, dark, airtight container away from direct sunlight."
            },
            {
              id: "5",
              title: "Can I consult with a pharmacist?",
              content: "Yes, our knowledgeable staff is available for consultations. We provide guidance on dosing, strain selection, and potential interactions."
            },
            {
              id: "6",
              title: "What payment methods do you accept?",
              content: "We accept cash and debit cards. Due to federal regulations, credit cards and online payments are not available at this time."
            },
            {
              id: "7",
              title: "Are there any side effects I should know about?",
              content: "While generally well-tolerated, some users may experience dry mouth, drowsiness, or dizziness. Start with lower doses to assess individual response."
            },
            {
              id: "8",
              title: "How quickly will I feel the effects?",
              content: "Effects typically begin within 15-30 minutes for smoked products and 1-2 hours for edibles. Duration varies based on dosage and individual metabolism."
            }
          ]}
          ariaLabel="Medical cannabis FAQ section"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Get in Touch"
          description="Have questions about our medical cannabis products or services? Contact our knowledgeable team today. We're here to help guide you through your medical cannabis journey."
          inputs={[
            {
              name: "name",
              type: "text",
              placeholder: "Full Name",
              required: true
            },
            {
              name: "email",
              type: "email",
              placeholder: "Email Address",
              required: true
            },
            {
              name: "phone",
              type: "tel",
              placeholder: "Phone Number",
              required: true
            }
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell us about your medical needs or questions...",
            rows: 5,
            required: true
          }}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764009845736-g46knuop.jpg"
          imageAlt="Medical consultation office"
          mediaPosition="right"
          buttonText="Send Message"
          ariaLabel="Contact form for medical cannabis inquiries"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          logoText="MediCann"
          copyrightText="© 2025 MediCann Medical Cannabis. All rights reserved."
          columns={[
            {
              title: "Products",
              items: [
                { label: "Cannabis Strains", href: "products" },
                { label: "Oils & Extracts", href: "products" },
                { label: "About Us", href: "about" }
              ]
            },
            {
              title: "Support",
              items: [
                { label: "FAQ", href: "faq" },
                { label: "Contact", href: "contact" },
                { label: "Testimonials", href: "testimonials" }
              ]
            },
            {
              title: "Legal",
              items: [
                { label: "Privacy Policy", href: "privacy" },
                { label: "Terms of Service", href: "terms" },
                { label: "Medical Disclaimer", href: "disclaimer" }
              ]
            }
          ]}
          ariaLabel="Site footer"
        />
      </div>
    </ThemeProvider>
  );
}