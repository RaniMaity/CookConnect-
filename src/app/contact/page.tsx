"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { Clock3, Mail, MapPin, MessageCircle, Send } from "lucide-react";
import Navbar from "@/components/Home/Navbar";
import Footer from "@/components/Home/Footer";
import { BrandName } from "@/components/common/BrandDisplay";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    lines: ["support@cookconnect.com"],
  },
  {
    icon: MapPin,
    title: "Location",
    lines: ["Kolkata, India"],
  },
  {
    icon: Clock3,
    title: "Support Hours",
    lines: ["Monday – Friday", "9:00 AM – 6:00 PM"],
  },
  {
    icon: MessageCircle,
    title: "Need Help?",
    lines: ["Our support team usually responds within 24 hours."],
  },
];

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 600));

    setIsSubmitting(false);
    setIsSubmitted(true);
    event.currentTarget.reset();
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#F8F9FA] dark:bg-zinc-950">
        <section className="border-b border-gray-200 bg-gradient-to-br from-[#173124]/5 via-background to-[#C76D1F]/10 px-5 py-16 dark:border-zinc-800 sm:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl font-extrabold tracking-tight text-[#173124] dark:text-white sm:text-5xl"
            >
              Contact <BrandName />
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="mx-auto mt-5 max-w-2xl text-base leading-8 text-gray-600 dark:text-zinc-400"
            >
              Have questions, feedback, or suggestions? We&apos;d love to hear from you.
              Fill out the form and our team will get back to you as soon as possible.
            </motion.p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <div className="grid gap-8 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-gray-200/80 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-9"
            >
              <h2 className="text-2xl font-extrabold text-[#173124] dark:text-white">
                Contact Information
              </h2>

              <div className="mt-8 space-y-6">
                {contactInfo.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex gap-4 border-b border-gray-100 pb-6 last:border-b-0 last:pb-0 dark:border-zinc-800"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#C76D1F]/10 text-[#C76D1F]">
                        <Icon size={20} />
                      </div>
                      <div>
                        <p className="font-bold text-[#173124] dark:text-white">{item.title}</p>
                        {item.lines.map((line) => (
                          <p
                            key={line}
                            className="mt-1 text-sm leading-6 text-gray-600 dark:text-zinc-400"
                          >
                            {line}
                          </p>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-gray-200/80 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-9"
            >
              <h2 className="text-2xl font-extrabold text-[#173124] dark:text-white">
                Send a Message
              </h2>

              {isSubmitted ? (
                <div className="mt-8 rounded-2xl border border-green-200 bg-green-50 p-6 text-center dark:border-green-900/50 dark:bg-green-950/30">
                  <p className="text-lg font-bold text-green-700 dark:text-green-400">
                    Thank you!
                  </p>
                  <p className="mt-2 text-sm text-green-600 dark:text-green-300">
                    Your message has been sent successfully.
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    className="mt-5 rounded-xl"
                    onClick={() => setIsSubmitted(false)}
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input
                      id="fullName"
                      name="fullName"
                      required
                      placeholder="Your full name"
                      className="h-11 rounded-xl"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="h-11 rounded-xl"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                      id="subject"
                      name="subject"
                      required
                      placeholder="How can we help?"
                      className="h-11 rounded-xl"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      placeholder="Write your message here..."
                      className="w-full rounded-xl border border-input bg-background px-3 py-3 text-sm outline-none focus:border-[#C76D1F] focus:ring-2 focus:ring-[#C76D1F]/20"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="h-11 w-full rounded-xl bg-[#C76D1F] font-bold text-white hover:bg-[#a85f18]"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                    <Send className="size-4" />
                  </Button>
                </form>
              )}
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
