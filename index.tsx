import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, Linkedin } from "lucide-react";

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  const contactDetails = [
    {
      icon: Mail,
      label: "Email",
      value: "kambajuliet10@gmail.com",
      href: "mailto:kambajuliet10@gmail.com"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+234 703 230 4821",
      href: "tel:+2347032304821"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/juliet-kamba",
      href: "https://www.linkedin.com/in/juliet-kamba/?skipRedirect=true"
    }
  ];

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-4 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="font-serif text-5xl md:text-7xl text-primary font-bold mb-4">Let's Work Together</h1>
          <p className="text-xl text-muted-foreground font-light leading-relaxed max-w-2xl">
            Available for marketing strategy, funnel design, and growth system projects.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          {/* Contact details — compact, OX background */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 bg-[#29080B] rounded-xl p-8 text-white space-y-6"
          >
            <h2 className="font-serif text-2xl font-bold text-[#FDD1A5] mb-6">Contact Details</h2>
            {contactDetails.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex items-start gap-4 group hover:opacity-80 transition-opacity"
                >
                  <div className="mt-0.5 p-2 rounded-full bg-white/10 group-hover:bg-[#FDD1A5] group-hover:text-[#29080B] transition-colors flex-shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/50 mb-0.5">{item.label}</p>
                    <p className="text-sm font-medium text-white/90 break-all">{item.value}</p>
                  </div>
                </a>
              );
            })}
          </motion.div>

          {/* Contact form — main focus, OX background */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-3"
          >
            {isSubmitted ? (
              <div className="bg-[#29080B] text-white rounded-xl p-10 text-center flex flex-col justify-center items-center min-h-[400px]">
                <div className="w-14 h-14 bg-[#FDD1A5] text-[#29080B] rounded-full flex items-center justify-center mb-6">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-serif font-bold mb-3 text-[#FDD1A5]">Message sent.</h3>
                <p className="text-white/70 mb-8">A response will come within 24 hours.</p>
                <Button onClick={() => setIsSubmitted(false)} variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  Send another message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 bg-[#29080B] text-white rounded-xl p-8">
                <h2 className="font-serif text-2xl font-bold text-[#FDD1A5] mb-6">Send a Message</h2>
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-white/70 mb-1.5">Name</label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/30 h-11 focus-visible:ring-[#FDD1A5]"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-white/70 mb-1.5">Email</label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/30 h-11 focus-visible:ring-[#FDD1A5]"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-white/70 mb-1.5">Message</label>
                  <Textarea
                    id="message"
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    required
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/30 resize-none focus-visible:ring-[#FDD1A5]"
                  />
                </div>
                <Button type="submit" size="lg" className="w-full h-12 text-base bg-[#FDD1A5] text-[#29080B] hover:bg-[#FDD1A5]/90 font-bold">
                  Send Message
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
