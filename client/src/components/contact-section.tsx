import { MapPin, Mail, Phone, Instagram, Linkedin, Send, Sparkles } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useState } from "react";

const contactFormSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  company: z.string().optional(),
  service: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
  botcheck: z.string().optional(),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export default function ContactSection() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      company: "",
      service: "",
      message: "",
      botcheck: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    // Spam protection - if honeypot field is filled, reject silently
    if (data.botcheck) {
      toast({
        title: "Message sent!",
        description: "We'll get back to you soon.",
      });
      form.reset();
      return;
    }

    setIsSubmitting(true);
    
    try {
      const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || 'e3f6d3c8-8b5a-4d1c-9e2f-7a4b6c8d9e0f';
      
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New Contact from ${data.firstName} ${data.lastName}`,
          from_name: `${data.firstName} ${data.lastName}`,
          email: data.email,
          reply_to: data.email,
          company: data.company || 'Not provided',
          service: data.service || 'Not specified',
          message: data.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        toast({
          title: "Message sent!",
          description: "We'll get back to you soon.",
        });
        form.reset();
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-black text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <motion.div 
          className="absolute top-40 left-20 w-32 h-32 bg-werket-yellow rounded-full blur-3xl"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-40 right-20 w-40 h-40 bg-werket-purple rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.1, 0.3]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-5xl md:text-7xl font-black mb-6 sm:mb-8 relative">
            LET'S <span className="text-werket-yellow relative">
              CREATE
              <div className="absolute -top-1 -right-2 sm:-top-2 sm:-right-4 w-4 h-4 sm:w-8 sm:h-8 bg-werket-purple transform rotate-45"></div>
            </span><br />
            SOMETHING <span className="text-werket-purple relative">
              AMAZING
              <div className="absolute bottom-0 left-0 w-12 h-2 sm:w-20 sm:h-3 bg-werket-yellow"></div>
              <div className="absolute -top-2 right-1/3 w-3 h-6 sm:w-6 sm:h-12 bg-werket-gray transform skew-x-12"></div>
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto px-4 sm:px-0">
            Ready to <span className="text-werket-yellow font-semibold">transform your brand</span>? Let's discuss your vision and make it reality.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-start px-4 sm:px-0">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="space-y-6 sm:space-y-8 mb-8 sm:mb-12">
              <motion.div 
                className="flex items-center group"
                whileHover={{ x: 10 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div 
                  className="w-16 h-16 bg-werket-purple/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mr-6 border border-werket-purple/30"
                  whileHover={{ 
                    backgroundColor: "rgba(128, 122, 255, 0.3)",
                    scale: 1.1
                  }}
                >
                  <MapPin className="text-werket-purple" size={24} />
                </motion.div>
                <div>
                  <p className="font-bold text-werket-yellow mb-1">Location</p>
                  <p className="text-gray-300">Melbourne, Australia</p>
                </div>
              </motion.div>

              <motion.div 
                className="flex items-center group"
                whileHover={{ x: 10 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div 
                  className="w-16 h-16 bg-werket-yellow/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mr-6 border border-werket-yellow/30"
                  whileHover={{ 
                    backgroundColor: "rgba(255, 238, 0, 0.3)",
                    scale: 1.1
                  }}
                >
                  <Mail className="text-werket-yellow" size={24} />
                </motion.div>
                <div>
                  <p className="font-bold text-werket-yellow mb-1">Email</p>
                  <p className="text-gray-300">hello@werket.com.au</p>
                </div>
              </motion.div>

              <motion.div 
                className="flex items-center group"
                whileHover={{ x: 10 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div 
                  className="w-16 h-16 bg-werket-purple/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mr-6 border border-werket-purple/30"
                  whileHover={{ 
                    backgroundColor: "rgba(128, 122, 255, 0.3)",
                    scale: 1.1
                  }}
                >
                  <Phone className="text-werket-purple" size={24} />
                </motion.div>
                <div>
                  <p className="font-bold text-werket-yellow mb-1">Phone</p>
                  <p className="text-gray-300">+61 3 1234 5678</p>
                </div>
              </motion.div>
            </div>

            <div className="border-t border-werket-purple/20 pt-8">
              <p className="text-werket-yellow mb-6 font-semibold">Follow Our Journey:</p>
              <div className="flex space-x-4">
                <motion.a 
                  href="#" 
                  className="w-14 h-14 bg-werket-purple rounded-2xl flex items-center justify-center text-white"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  data-testid="social-instagram"
                >
                  <Instagram size={24} />
                </motion.a>
                <motion.a 
                  href="#" 
                  className="w-14 h-14 bg-werket-yellow rounded-2xl flex items-center justify-center text-black"
                  whileHover={{ scale: 1.1, rotate: -5 }}
                  whileTap={{ scale: 0.95 }}
                  data-testid="social-linkedin"
                >
                  <Linkedin size={24} />
                </motion.a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-werket-purple/20 shadow-2xl">
              <motion.div 
                className="flex items-center mb-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Sparkles className="text-werket-yellow mr-3" size={24} />
                <h3 className="text-2xl font-bold text-white">Start Your Project</h3>
              </motion.div>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="firstName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-300">First Name</FormLabel>
                          <FormControl>
                            <Input 
                              {...field} 
                              className="bg-white/10 border-werket-purple/30 text-white placeholder:text-gray-400 focus:border-werket-yellow"
                              data-testid="input-firstname" 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="lastName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-300">Last Name</FormLabel>
                          <FormControl>
                            <Input 
                              {...field} 
                              className="bg-white/10 border-werket-purple/30 text-white placeholder:text-gray-400 focus:border-werket-yellow"
                              data-testid="input-lastname" 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-300">Email</FormLabel>
                        <FormControl>
                          <Input 
                            type="email" 
                            {...field} 
                            className="bg-white/10 border-werket-purple/30 text-white placeholder:text-gray-400 focus:border-werket-yellow"
                            data-testid="input-email" 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="company"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-300">Company</FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            value={field.value || ""}
                            className="bg-white/10 border-werket-purple/30 text-white placeholder:text-gray-400 focus:border-werket-yellow"
                            data-testid="input-company" 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="service"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-300">Service Interest</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value || ""}>
                          <FormControl>
                            <SelectTrigger 
                              className="bg-white/10 border-werket-purple/30 text-white focus:border-werket-yellow"
                              data-testid="select-service"
                            >
                              <SelectValue placeholder="Select a service" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="bg-black border-werket-purple/30">
                            <SelectItem value="branding" className="text-white hover:bg-werket-purple/20">Creative Branding</SelectItem>
                            <SelectItem value="production" className="text-white hover:bg-werket-purple/20">Content Production</SelectItem>
                            <SelectItem value="campaigns" className="text-white hover:bg-werket-purple/20">Integrated Campaigns</SelectItem>
                            <SelectItem value="consultation" className="text-white hover:bg-werket-purple/20">Consultation</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-300">Message</FormLabel>
                        <FormControl>
                          <Textarea 
                            {...field} 
                            rows={4}
                            placeholder="Tell us about your vision..."
                            className="bg-white/10 border-werket-purple/30 text-white placeholder:text-gray-400 focus:border-werket-yellow resize-none"
                            data-testid="textarea-message"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Honeypot field for spam protection - hidden from users */}
                  <FormField
                    control={form.control}
                    name="botcheck"
                    render={({ field }) => (
                      <FormItem className="hidden">
                        <FormControl>
                          <Input {...field} tabIndex={-1} autoComplete="off" />
                        </FormControl>
                      </FormItem>
                    )}
                  />

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                  >
                    <Button 
                      type="submit" 
                      className="w-full bg-werket-yellow text-black py-4 rounded-2xl font-bold text-lg hover:bg-yellow-400 transition-all duration-300 group"
                      disabled={isSubmitting}
                      data-testid="button-submit-contact"
                    >
                      <motion.div 
                        className="flex items-center justify-center"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        {isSubmitting ? "Sending..." : (
                          <>
                            <Send className="mr-2 group-hover:translate-x-1 transition-transform duration-300" size={20} />
                            Send Message
                          </>
                        )}
                      </motion.div>
                    </Button>
                  </motion.div>
                </form>
              </Form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}