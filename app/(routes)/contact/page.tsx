import { siteContent } from "@/lib/content";
import BusinessCard from "@/components/business-card";

const ContactPage = () => {
  return (
    <div className="py-20 ">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h2 className="text-pretty text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
            Contact Us
          </h2>
          <p className="mt-6 text-lg/8 text-gray-600">{siteContent.contactDescription}</p>
          <div className="mt-16">
            <BusinessCard />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
