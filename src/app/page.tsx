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
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Rooms",
          id: "rooms",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Mountain Hotel Buea"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardRotatedCarousel
      background={{
        variant: "plain",
      }}
      title="Experience Serenity Above the Clouds"
      description="Discover 4-star luxury nestled in the heart of the Buea mountains, where comfort meets the majesty of Cameroon's volcanic slopes."
      buttons={[
        {
          text: "Book Your Stay",
          href: "#contact",
        },
      ]}
      carouselItems={[
        {
          id: "c1",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=12q9f0&_wi=1",
          imageAlt: "Mountain View",
        },
        {
          id: "c2",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=tmg39l&_wi=1",
          imageAlt: "Lounge",
        },
        {
          id: "c3",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=ew4l2h&_wi=1",
          imageAlt: "Valley",
        },
        {
          id: "c4",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=ou2ou5&_wi=1",
          imageAlt: "Summit",
        },
        {
          id: "c5",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=njm5v8&_wi=1",
          imageAlt: "Bathroom",
        },
        {
          id: "c6",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=vi3u70",
          imageAlt: "Trail",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={true}
      title="Welcome to Mountain Hotel Buea"
      buttons={[
        {
          text: "Learn More",
          href: "#about",
        },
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
          id: "p1",
          name: "Deluxe Room",
          price: "$150/night",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=5rdg61",
        },
        {
          id: "p2",
          name: "King Suite",
          price: "$250/night",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=vqk5e2",
        },
        {
          id: "p3",
          name: "Mountain Suite",
          price: "$300/night",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=a8fwq9",
        },
        {
          id: "p4",
          name: "Standard Room",
          price: "$120/night",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=rtynwb",
        },
        {
          id: "p5",
          name: "Family Suite",
          price: "$280/night",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=7p743b",
        },
        {
          id: "p6",
          name: "VIP Suite",
          price: "$450/night",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=7hpcs2",
        },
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
          id: "sp1",
          badge: "Popular",
          price: "$500",
          subtitle: "Weekend Getaway",
          features: [
            "2 Nights Stay",
            "Guided Hiking",
            "Full Board",
          ],
        },
        {
          id: "sp2",
          badge: "Luxury",
          price: "$800",
          subtitle: "Mountain Escape",
          features: [
            "3 Nights Stay",
            "Spa Session",
            "Private Tour",
            "Gourmet Dining",
          ],
        },
        {
          id: "sp3",
          badge: "Adventure",
          price: "$650",
          subtitle: "Trekking Adventure",
          features: [
            "2 Nights Stay",
            "Summit Guide",
            "Gear Rental",
            "Breakfast",
          ],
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
          id: "t1",
          name: "Sarah J.",
          date: "Oct 2023",
          title: "Amazing Views",
          quote: "The view from the room was simply breathtaking. Truly the best spot in Buea.",
          tag: "Guest",
          avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=59fkk7",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=12q9f0&_wi=2",
          imageAlt: "smiling guest portrait",
        },
        {
          id: "t2",
          name: "Michael B.",
          date: "Sep 2023",
          title: "Great Service",
          quote: "Staff were attentive and helpful throughout our stay. Excellent food as well.",
          tag: "Traveler",
          avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=wn1j04",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=tmg39l&_wi=2",
          imageAlt: "smiling guest portrait",
        },
        {
          id: "t3",
          name: "Elena P.",
          date: "Aug 2023",
          title: "Perfect Retreat",
          quote: "Such a peaceful atmosphere, exactly what I needed to escape the city.",
          tag: "Guest",
          avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=89ujto",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=ew4l2h&_wi=2",
          imageAlt: "smiling guest portrait",
        },
        {
          id: "t4",
          name: "David W.",
          date: "July 2023",
          title: "Top Notch",
          quote: "Everything from the bed to the bathroom felt high-end. 4 stars well earned.",
          tag: "Business",
          avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=qyuc3q",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=ou2ou5&_wi=2",
          imageAlt: "smiling guest portrait",
        },
        {
          id: "t5",
          name: "Jane D.",
          date: "June 2023",
          title: "Lovely Stay",
          quote: "Would definitely return for another mountain trek. Highly recommend.",
          tag: "Traveler",
          avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=xmv7a9",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=njm5v8&_wi=2",
          imageAlt: "smiling guest portrait",
        },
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
          id: "b1",
          category: "Trekking",
          title: "Mount Cameroon Hiking Tips",
          excerpt: "Prepare for the ultimate challenge with our guided trekking tips.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=oxnqck",
          authorName: "Admin",
          authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=1i95yb",
          date: "Oct 1, 2023",
        },
        {
          id: "b2",
          category: "Local",
          title: "Best Local Dishes to Try",
          excerpt: "Explore the rich culinary heritage of Buea and South West Cameroon.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=p3bo5a",
          authorName: "Chef",
          authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=8h3j6z",
          date: "Sep 15, 2023",
        },
        {
          id: "b3",
          category: "History",
          title: "Buea: The Historic Mountain Capital",
          excerpt: "Discover the unique colonial and cultural history of our city.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=ek3x2d",
          authorName: "Admin",
          authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=dey0y5",
          date: "Aug 20, 2023",
        },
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
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Special requests or reservation dates...",
        rows: 4,
      }}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=yqunxq"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Mountain Hotel Buea"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Terms of Service",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
