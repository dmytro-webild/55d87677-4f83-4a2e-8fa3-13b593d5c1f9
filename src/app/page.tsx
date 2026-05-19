"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import BlogCardOne from '@/components/sections/blog/BlogCardOne';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import TextAbout from '@/components/sections/about/TextAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="medium"
        sizing="mediumLargeSizeMediumTitles"
        background="aurora"
        cardStyle="outline"
        primaryButtonStyle="flat"
        secondaryButtonStyle="solid"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",          id: "hero"},
        {
          name: "About",          id: "about"},
        {
          name: "Rooms",          id: "rooms"},
        {
          name: "Contact",          id: "contact"},
      ]}
      brandName="Mountain Hotel Buea"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardRotatedCarousel
      background={{
        variant: "plain"}}
      title="Experience Serenity Above the Clouds"
      description="Discover 4-star luxury nestled in the heart of the Buea mountains, where comfort meets the majesty of Cameroon's volcanic slopes."
      buttons={[
        {
          text: "Book Your Stay",          href: "#contact"},
      ]}
      carouselItems={[
        {
          id: "c1",          imageSrc: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop",          imageAlt: "Mountain View"},
        {
          id: "c2",          imageSrc: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop",          imageAlt: "Lounge"},
        {
          id: "c3",          imageSrc: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=2070&auto=format&fit=crop",          imageAlt: "Valley"},
        {
          id: "c4",          imageSrc: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop&_wi=1",          imageAlt: "Summit"},
        {
          id: "c5",          imageSrc: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop",          imageAlt: "Bathroom"},
        {
          id: "c6",          imageSrc: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2071&auto=format&fit=crop",          imageAlt: "Trail"},
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={true}
      title="Welcome to Mountain Hotel Buea"
      buttons={[
        {
          text: "Learn More",          href: "#about"},
      ]}
    />
  </div>

  <div id="rooms" data-section="rooms">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",          name: "Deluxe Room",          price: "$150/night",          imageSrc: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2070&auto=format&fit=crop"},
        {
          id: "p2",          name: "King Suite",          price: "$250/night",          imageSrc: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=2074&auto=format&fit=crop"},
        {
          id: "p3",          name: "Mountain Suite",          price: "$300/night",          imageSrc: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop&_wi=2"},
        {
          id: "p4",          name: "Standard Room",          price: "$120/night",          imageSrc: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=2070&auto=format&fit=crop"},
        {
          id: "p5",          name: "Family Suite",          price: "$280/night",          imageSrc: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?q=80&w=2070&auto=format&fit=crop"},
        {
          id: "p6",          name: "VIP Suite",          price: "$450/night",          imageSrc: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070&auto=format&fit=crop"},
      ]}
      title="Our Accommodations"
      description="Luxurious rooms designed for comfort and panoramic mountain views."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardOne
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      plans={[
        {
          id: "sp1",          badge: "Popular",          price: "$500",          subtitle: "Weekend Getaway",          features: [
            "2 Nights Stay",            "Guided Hiking",            "Full Board"],
        },
        {
          id: "sp2",          badge: "Luxury",          price: "$800",          subtitle: "Mountain Escape",          features: [
            "3 Nights Stay",            "Spa Session",            "Private Tour",            "Gourmet Dining"],
        },
        {
          id: "sp3",          badge: "Adventure",          price: "$650",          subtitle: "Trekking Adventure",          features: [
            "2 Nights Stay",            "Summit Guide",            "Gear Rental",            "Breakfast"],
        },
      ]}
      title="Experience Packages"
      description="Curated experiences to help you explore the beauty of Buea."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",          name: "Sarah J.",          date: "Oct 2023",          title: "Amazing Views",          quote: "The view from the room was simply breathtaking. Truly the best spot in Buea.",          tag: "Guest",          avatarSrc: "https://i.pravatar.cc/150?u=sarah",          imageSrc: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop",          imageAlt: "smiling guest portrait"},
        {
          id: "t2",          name: "Michael B.",          date: "Sep 2023",          title: "Great Service",          quote: "Staff were attentive and helpful throughout our stay. Excellent food as well.",          tag: "Traveler",          avatarSrc: "https://i.pravatar.cc/150?u=michael",          imageSrc: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop",          imageAlt: "smiling guest portrait"},
        {
          id: "t3",          name: "Elena P.",          date: "Aug 2023",          title: "Perfect Retreat",          quote: "Such a peaceful atmosphere, exactly what I needed to escape the city.",          tag: "Guest",          avatarSrc: "https://i.pravatar.cc/150?u=elena",          imageSrc: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop",          imageAlt: "smiling guest portrait"},
      ]}
      title="Guest Testimonials"
      description="What our guests say about their stay at Mountain Hotel Buea."
    />
  </div>

  <div id="blog" data-section="blog">
      <BlogCardOne
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      title="Explore Buea & Beyond"
      description="Insights and guides to your surroundings."
      blogs={[
        {
          id: "b1",          category: "Trekking",          title: "Mount Cameroon Hiking Tips",          excerpt: "Prepare for the ultimate challenge with our guided trekking tips.",          imageSrc: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?q=80&w=2076&auto=format&fit=crop",          authorName: "Admin",          authorAvatar: "https://i.pravatar.cc/150?u=admin",          date: "Oct 1, 2023"},
        {
          id: "b2",          category: "Local",          title: "Best Local Dishes to Try",          excerpt: "Explore the rich culinary heritage of Buea and South West Cameroon.",          imageSrc: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop",          authorName: "Chef",          authorAvatar: "https://i.pravatar.cc/150?u=chef",          date: "Sep 15, 2023"},
        {
          id: "b3",          category: "History",          title: "Buea: The Historic Mountain Capital",          excerpt: "Discover the unique colonial and cultural history of our city.",          imageSrc: "https://images.unsplash.com/photo-1565156683709-753834a2fe51?q=80&w=2070&auto=format&fit=crop",          authorName: "Admin",          authorAvatar: "https://i.pravatar.cc/150?u=admin2",          date: "Aug 20, 2023"},
      ]}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Book Your Stay"
      description="Ready to experience the heights? Contact our reception to secure your room."
      inputs={[
        {
          name: "name",          type: "text",          placeholder: "Your Name",          required: true,
        },
        {
          name: "email",          type: "email",          placeholder: "Your Email",          required: true,
        },
      ]}
      textarea={{
        name: "message",        placeholder: "Special requests or reservation dates...",        rows: 4,
      }}
      imageSrc="https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=2080&auto=format&fit=crop"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Mountain Hotel Buea"
      logoSrc="https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2070&auto=format&fit=crop"
      leftLink={{
        text: "Privacy Policy",        href: "#"}}
      rightLink={{
        text: "Terms of Service",        href: "#"}}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
