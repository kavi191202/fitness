
import {
  MapPin,
  Phone,
  Mail,
  Clock,
} from "lucide-react";

import { contactInfo } from "@/data/contact";
import ContactForm from "./ContactForm";


export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-white px-6 py-24 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#8171b5]">
            Get In Touch
          </p>

          <h2 className="text-3xl font-black text-[#17152b] sm:text-4xl">
            Let&apos;s Start Your Fitness Journey
          </h2>

          <p className="mt-5 text-sm leading-7 text-gray-500">
            Have questions about our membership plans or training
            programs? Send us a message. We&apos;d love to hear from you.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">

          {/* Contact Information */}
          <div className="rounded-3xl bg-[#17152b] p-8 text-white sm:p-10">

            <h3 className="text-2xl font-bold">
              Contact Information
            </h3>

            <p className="mt-3 text-sm leading-7 text-gray-300">
              Reach out to our team for membership enquiries,
              fitness guidance and general information.
            </p>

            <div className="mt-10 space-y-8">

              <div className="flex gap-4">
                <MapPin className="shrink-0 text-[#a99acb]" size={23} />
                <div>
                  <h4 className="font-bold">Our Location</h4>
                  <p className="mt-2 text-sm text-gray-300">
                    {contactInfo.address}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Phone className="shrink-0 text-[#a99acb]" size={23} />
                <div>
                  <h4 className="font-bold">Phone Number</h4>
                  <a
                    href={`tel:${contactInfo.phone}`}
                    className="mt-2 block text-sm text-gray-300 hover:text-white"
                  >
                    {contactInfo.phone}
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <Mail className="shrink-0 text-[#a99acb]" size={23} />
                <div>
                  <h4 className="font-bold">Email Address</h4>
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="mt-2 block text-sm text-gray-300 hover:text-white"
                  >
                    {contactInfo.email}
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <Clock className="shrink-0 text-[#a99acb]" size={23} />
                <div>
                  <h4 className="font-bold">Opening Hours</h4>

                  <div className="mt-3 space-y-3">
                    {contactInfo.openingHours.map((item) => (
                      <div
                        key={item.day}
                        className="flex flex-wrap justify-between gap-3 text-sm text-gray-300"
                      >
                        <span>{item.day}</span>
                        <span>{item.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-lg shadow-gray-100 sm:p-10">
            <h3 className="mb-2 text-2xl font-bold text-[#17152b]">
              Send Us a Message
            </h3>

            <p className="mb-8 text-sm text-gray-500">
              Fill in the form and our team will be happy to assist you.
            </p>

            <ContactForm />
          </div>

        </div>
      </div>
    </section>
  );
}
