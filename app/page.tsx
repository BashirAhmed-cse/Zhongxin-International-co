import Certificates from "@/components/Certificates";
import CompanyOverview from "@/components/CompanyOverview";
import CsrSection from "@/components/CsrSection";
import CustomerSupport from "@/components/CustomerSupport";
import FabricPictureGallery from "@/components/FabricPictureGallery";
import Hero from "@/components/Hero";
import LocationMap from "@/components/LocationMap";
import ManagementSection from "@/components/ManagementSection";
import MicroFiberCollections from "@/components/MicroFiberCollections";
import OurProductsAndServices from "@/components/OurProductsAndServices";
import OurSustainableProduct from "@/components/OurSustainableProduct";
import PromotionalTools from "@/components/PromotionalTools";
import QcActivities from "@/components/QcActivities";
import StrategicPartnership from "@/components/StrategicPartnership";
import StrategicPartnership2 from "@/components/StrategicPartnership2";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <section id="hero">
    <Hero />
  </section>
      <section id="management">
        <ManagementSection/>
      </section>
      <section id="company-overview">
        <CompanyOverview/>
      </section>
      <section id="strategic-partnership">
        <StrategicPartnership/>
      </section>
      <section id="strategic-partnership2">
        <StrategicPartnership2/>
      </section>
      <section id="our-products-and-services">
        <OurProductsAndServices/>
      </section>
      <section id="our-sustainable-product">
        <OurSustainableProduct/>
      </section>
      <section id="fabric-picture-gallery">
        <FabricPictureGallery/>
      </section>
      <section id="micro-fiber-collections">
        <MicroFiberCollections/>
      </section>
      <section id="promotional-tools">
        <PromotionalTools/>
      </section>
      <section id="qc-activities">
        <QcActivities/>
      </section>
      <section id="certificates">
        <Certificates/>
      </section>
      <section id="csr-section">
        <CsrSection/>
      </section>
      <section id="customer-support">
        <CustomerSupport/>
      </section>
      <section id="location-map">
        <LocationMap/>
      </section>
    </main>
  )
}