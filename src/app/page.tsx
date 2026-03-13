"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import ContactFaq from '@/components/sections/contact/ContactFaq';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import { Heart, HelpCircle, Phone, ShoppingCart, Sparkles, Star, TrendingUp } from 'lucide-react';

export default function SabziBazarLanding() {
  return (
    <ThemeProvider
      defaultButtonVariant="shift-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="smallMedium"
      sizing="mediumLargeSizeMediumTitles"
      background="fluid"
      cardStyle="outline"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="glass"
      headingFontWeight="bold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleFullscreen
          navItems={[
            { name: "Home", id: "home" },
            { name: "About", id: "about" },
            { name: "Products", id: "products" },
            { name: "Reviews", id: "reviews" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="Sabzi Bazar"
          bottomLeftText="49 N Progress Ave, Harrisburg, PA"
          bottomRightText="(717) 412-0379"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitDualMedia
          title="Your Local Indian & Nepali Grocery Store in Harrisburg"
          description="Authentic spices, snacks, and groceries from South Asia — right in your neighborhood. Fresh products, friendly staff, and affordable prices. Experience the flavors of home at Sabzi Bazar."
          tag="Authentic South Asian Groceries"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          background={{ variant: "radial-gradient" }}
          buttons={[
            { text: "Get Directions", href: "#contact" },
            { text: "Call Store", href: "tel:(717)412-0379" }
          ]}
          buttonAnimation="slide-up"
          mediaItems={[
            {
              imageSrc: "http://img.b2bpic.net/free-photo/top-view-different-seasonings-with-garlic-white-table-pepper-spice_140725-126416.jpg",              imageAlt: "Colorful Indian spices and masalas"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/top-view-vegetables-different-colors-bell-peppers-lemon-parsley-dill-dark-table-with-copy-space_140725-59413.jpg",              imageAlt: "Fresh South Asian vegetables and produce"
            }
          ]}
          mediaAnimation="slide-up"
          rating={5}
          ratingText="Trusted by the local community"
        />
      </div>

      <div id="about" data-section="about">
        <MetricSplitMediaAbout
          title="Serving the Harrisburg Community"
          description="Sabzi Bazar is your neighborhood destination for authentic Indian and Nepali groceries. We pride ourselves on offering the highest quality products, friendly and knowledgeable staff, a clean and organized shopping environment, and affordable prices that make authentic South Asian cooking accessible to everyone. Whether you're looking for specialty spices, traditional lentils, international snacks, or everyday household essentials, we have everything you need."
          tag="Community Trust"
          tagIcon={Heart}
          tagAnimation="slide-up"
          metrics={[
            { value: "20+", title: "Years Experience" },
            { value: "500+", title: "Products Available" },
            { value: "2,000+", title: "Happy Customers" }
          ]}
          useInvertedBackground={true}
          imageSrc="http://img.b2bpic.net/free-photo/woman-with-hygienic-mask-rubber-gloves-shopping-cart-grocery-buying-vegetables-corona-virus-preparing-pandemic-quarantine_342744-497.jpg"
          imageAlt="Clean and organized Sabzi Bazar store interior"
          mediaAnimation="slide-up"
          metricsAnimation="slide-up"
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardTwo
          title="Our Product Categories"
          description="Explore our wide selection of authentic South Asian groceries, carefully curated to meet all your cooking and household needs."
          tag="Premium Selection"
          tagIcon={ShoppingCart}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          products={[
            {
              id: "spices",              brand: "Sabzi Selection",              name: "Spices & Masalas",              price: "Fresh Stock",              rating: 5,
              reviewCount: "Authentic Blends",              imageSrc: "http://img.b2bpic.net/free-photo/side-view-women-shopping-groceries_23-2149461693.jpg",              imageAlt: "Traditional Indian spice collection"
            },
            {
              id: "rice-lentils",              brand: "Sabzi Selection",              name: "Rice & Lentils",              price: "Pantry Staples",              rating: 5,
              reviewCount: "Premium Quality",              imageSrc: "http://img.b2bpic.net/free-photo/green-lentils-wooden-spoon_176474-2108.jpg",              imageAlt: "Basmati rice and traditional dals"
            },
            {
              id: "snacks-sweets",              brand: "Sabzi Selection",              name: "Snacks & Sweets",              price: "Favorite Treats",              rating: 5,
              reviewCount: "Traditional Favorites",              imageSrc: "http://img.b2bpic.net/free-photo/top-view-food-banquet_23-2149893468.jpg?_wi=1",              imageAlt: "South Asian snacks and desserts"
            },
            {
              id: "frozen",              brand: "Sabzi Selection",              name: "Frozen Foods",              price: "Ready-to-Cook",              rating: 5,
              reviewCount: "Convenient Options",              imageSrc: "http://img.b2bpic.net/free-photo/containers-with-spices-near-lime-dishes_23-2147894941.jpg",              imageAlt: "Frozen ready-to-eat meals"
            },
            {
              id: "household",              brand: "Sabzi Selection",              name: "Household Items",              price: "Daily Essentials",              rating: 5,
              reviewCount: "Quality Supplies",              imageSrc: "http://img.b2bpic.net/free-photo/top-view-food-banquet_23-2149893468.jpg?_wi=2",              imageAlt: "Household cleaning and essentials"
            },
            {
              id: "beverages",              brand: "Sabzi Selection",              name: "Beverages",              price: "Specialty Drinks",              rating: 5,
              reviewCount: "Traditional Brews",              imageSrc: "http://img.b2bpic.net/free-photo/top-view-cup-tea-with-fresh-black-tea-gray-background-flower-color-flavor-photo-breakfast-ceremony-coffee_140725-160840.jpg",              imageAlt: "Traditional Indian tea and beverages"
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="What Our Customers Say"
          description="Real reviews from community members who trust Sabzi Bazar for their authentic South Asian grocery needs."
          tag="Customer Reviews"
          tagIcon={Star}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          testimonials={[
            {
              id: "review1",              name: "Priya Patel",              role: "Home Cook",              company: "Harrisburg Community",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/front-view-cute-girl-looking-away_23-2148436134.jpg",              imageAlt: "Priya Patel"
            },
            {
              id: "review2",              name: "Rajesh Kumar",              role: "Regular Shopper",              company: "Harrisburg Community",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/pretty-young-girl-resting-big-soft-chair-cafe-chatting-phone_1153-5111.jpg",              imageAlt: "Rajesh Kumar"
            },
            {
              id: "review3",              name: "Neha Sharma",              role: "Local Resident",              company: "Harrisburg Community",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/man-woman-with-medical-masks-out-grocery-shopping-with-shopping-cart_23-2149483210.jpg",              imageAlt: "Neha Sharma"
            },
            {
              id: "review4",              name: "Arjun Singh",              role: "Family Shopper",              company: "Harrisburg Community",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/long-distance-relationship-couple-meeting-after-long-time_23-2149315863.jpg",              imageAlt: "Arjun Singh"
            },
            {
              id: "review5",              name: "Deepa Verma",              role: "Regular Customer",              company: "Harrisburg Community",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-holding-shopping-bag_23-2149313442.jpg",              imageAlt: "Deepa Verma"
            },
            {
              id: "review6",              name: "Amit Patel",              role: "Community Member",              company: "Harrisburg Community",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-african-american-woman-cafe_273609-5072.jpg",              imageAlt: "Amit Patel"
            }
          ]}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardSeven
          title="Sabzi Bazar by the Numbers"
          description="Trusted by thousands of families in Harrisburg for authentic South Asian groceries and exceptional service."
          tag="Impact & Growth"
          tagIcon={TrendingUp}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="blur-reveal"
          metrics={[
            {
              id: "metric1",              value: "2,000+",              title: "Happy Customers",              items: ["Families served", "Local community", "Regular shoppers"]
            },
            {
              id: "metric2",              value: "500+",              title: "Products Stocked",              items: ["Spices & masalas", "Rice & lentils", "International snacks"]
            },
            {
              id: "metric3",              value: "9 PM",              title: "Daily Closing",              items: ["Extended hours", "Convenient access", "Open daily"]
            },
            {
              id: "metric4",              value: "100%",              title: "Authentic",              items: ["Genuine products", "Quality assured", "Community trusted"]
            }
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitMedia
          title="Frequently Asked Questions"
          description="Everything you need to know about shopping at Sabzi Bazar. Have a question? We're here to help!"
          tag="Common Questions"
          tagIcon={HelpCircle}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          mediaPosition="right"
          mediaAnimation="slide-up"
          faqsAnimation="slide-up"
          faqs={[
            {
              id: "faq1",              title: "What are your store hours?",              content: "We're open daily from 10 AM to 9 PM. This gives you plenty of time to shop for your favorite Indian and Nepali groceries. We're conveniently located at 49 N Progress Ave in Progress Plaza, Harrisburg, PA."
            },
            {
              id: "faq2",              title: "Do you offer bulk orders?",              content: "Yes! We welcome bulk orders for restaurants, caterers, and community events. For bulk inquiries, please call us at (717) 412-0379 to discuss your needs and get special pricing."
            },
            {
              id: "faq3",              title: "Are your products authentic?",              content: "Absolutely. We source our products directly from trusted suppliers in India and Nepal. All our spices, lentils, rice, snacks, and household items are 100% authentic and meet our strict quality standards."
            },
            {
              id: "faq4",              title: "Do you carry items for dietary restrictions?",              content: "Yes, we stock a variety of products suitable for different dietary needs including vegetarian, vegan, and gluten-free options. Our knowledgeable staff can help you find exactly what you're looking for."
            },
            {
              id: "faq5",              title: "How can I find specific products?",              content: "Feel free to call us at (717) 412-0379 or visit our store. Our friendly staff can help you locate any item. You can also visit us in person to browse our full selection."
            },
            {
              id: "faq6",              title: "Do you deliver?",              content: "Currently, we operate as an in-store retail business. We encourage you to visit us at Progress Plaza to experience our full selection and get personalized recommendations from our knowledgeable staff."
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactFaq
          faqs={[
            {
              id: "contact1",              title: "Store Address",              content: "49 N Progress Ave, Harrisburg, PA 17109 (Progress Plaza)"
            },
            {
              id: "contact2",              title: "Phone Number",              content: "(717) 412-0379 - Call us to inquire about products, bulk orders, or directions"
            },
            {
              id: "contact3",              title: "Business Hours",              content: "Open Daily: 10 AM - 9 PM"
            }
          ]}
          ctaTitle="Get in Touch"
          ctaDescription="Ready to explore authentic South Asian groceries? Visit Sabzi Bazar at our Progress Plaza location or give us a call. Our friendly staff is ready to help you find exactly what you need."
          ctaButton={{ text: "Call (717) 412-0379", href: "tel:(717)412-0379" }}
          ctaIcon={Phone}
          useInvertedBackground={false}
          animationType="slide-up"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseReveal
          columns={[
            {
              title: "Quick Links",              items: [
                { label: "Home", href: "#" },
                { label: "About Us", href: "#about" },
                { label: "Products", href: "#products" },
                { label: "Reviews", href: "#testimonials" }
              ]
            },
            {
              title: "Contact Info",              items: [
                { label: "Phone: (717) 412-0379", href: "tel:(717)412-0379" },
                { label: "49 N Progress Ave, Harrisburg, PA 17109", href: "#" },
                { label: "Open Daily 10 AM - 9 PM", href: "#" }
              ]
            },
            {
              title: "Social",              items: [
                { label: "Facebook", href: "#" },
                { label: "Instagram", href: "#" },
                { label: "Google Reviews", href: "#" }
              ]
            }
          ]}
          copyrightText="© 2024 Sabzi Bazar Grocery Store. All rights reserved. Serving Harrisburg with authentic Indian and Nepali groceries."
        />
      </div>
    </ThemeProvider>
  );
}