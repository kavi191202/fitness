
"use client";

import { useState } from "react";
import { Send } from "lucide-react";

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState<Partial<ContactFormData>>({});
  const [success, setSuccess] = useState("");

  const validateForm = () => {
    const newErrors: Partial<ContactFormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit phone number";
    }

    if (formData.message.trim().length < 10) {
      newErrors.message = "Message must contain at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setSuccess("");
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Frontend demonstration only. No message is sent to a server.
    setSuccess("Thank you! Your form has been validated successfully.");

    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    });

    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">

      <div>
        <label className="mb-2 block text-sm font-semibold text-[#17152b]">
          Full Name
        </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your full name"
          className="w-full rounded-xl border border-gray-200 px-5 py-4 text-sm outline-none transition focus:border-[#8171b5] focus:ring-2 focus:ring-[#8171b5]/10"
        />
        {errors.name && (
          <p className="mt-2 text-xs text-red-500">{errors.name}</p>
        )}
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold text-[#17152b]">
          Email Address
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
          className="w-full rounded-xl border border-gray-200 px-5 py-4 text-sm outline-none transition focus:border-[#8171b5] focus:ring-2 focus:ring-[#8171b5]/10"
        />
        {errors.email && (
          <p className="mt-2 text-xs text-red-500">{errors.email}</p>
        )}
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold text-[#17152b]">
          Phone Number
        </label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Enter 10-digit phone number"
          className="w-full rounded-xl border border-gray-200 px-5 py-4 text-sm outline-none transition focus:border-[#8171b5] focus:ring-2 focus:ring-[#8171b5]/10"
        />
        {errors.phone && (
          <p className="mt-2 text-xs text-red-500">{errors.phone}</p>
        )}
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold text-[#17152b]">
          Your Message
        </label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Write your message..."
          rows={5}
          className="w-full resize-none rounded-xl border border-gray-200 px-5 py-4 text-sm outline-none transition focus:border-[#8171b5] focus:ring-2 focus:ring-[#8171b5]/10"
        />
        {errors.message && (
          <p className="mt-2 text-xs text-red-500">{errors.message}</p>
        )}
      </div>

      {success && (
        <p className="rounded-xl bg-green-50 p-4 text-sm text-green-700">
          {success}
        </p>
      )}

      <button
        type="submit"
        className="flex w-full items-center justify-center gap-3 rounded-full bg-[#8171b5] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#17152b]"
      >
        Send Message
        <Send size={17} />
      </button>

    </form>
  );
}
