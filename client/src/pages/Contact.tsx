import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertLeadSchema } from "@shared/schema";
import { useCreateLead } from "@/hooks/use-leads";
import { z } from "zod";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Phone, Mail, Clock, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

// Locations data
const locations = [
  {
    name: "Montreal Downtown Campus",
    address: "123 Education Blvd, Suite 200, Montreal, QC H3B 1A1",
    phone: "(514) 555-0123",
    hours: "Mon-Fri, 9am - 5pm EST",
    mapUrl: "https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=123%20Education%20Blvd%20Montreal%20QC&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
  },
  {
    name: "Laval Campus", 
    address: "456 College Ave, Laval, QC H7L 4W5",
    phone: "(450) 555-0145",
    hours: "Mon-Fri, 9am - 5pm EST",
    mapUrl: "https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=456%20College%20Ave%20Laval%20QC&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
  },
  {
    name: "Longueuil Campus",
    address: "789 Learning Street, Longueuil, QC J4K 2M8", 
    phone: "(450) 555-0189",
    hours: "Mon-Fri, 9am - 5pm EST",
    mapUrl: "https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=789%20Learning%20Street%20Longueuil%20QC&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
  },
  {
    name: "West Island Campus",
    address: "321 Knowledge Road, Dollard-des-Ormeaux, QC H9B 2R3",
    phone: "(514) 555-0234", 
    hours: "Mon-Fri, 9am - 5pm EST",
    mapUrl: "https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=321%20Knowledge%20Road%20Dollard-des-Ormeaux%20QC&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
  },
  {
    name: "South Shore Campus",
    address: "654 Career Lane, Brossard, QC J4Z 1G9",
    phone: "(450) 555-0278",
    hours: "Mon-Fri, 9am - 5pm EST", 
    mapUrl: "https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=654%20Career%20Lane%20Brossard%20QC&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
  }
];

// Add specific validation messages
const formSchema = insertLeadSchema.extend({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number is required"),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function Contact() {
  const { mutate, isPending } = useCreateLead();
  const [selectedLocation, setSelectedLocation] = useState(0);
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      programOfInterest: "",
      message: ""
    }
  });

  const onSubmit = (data: FormValues) => {
    mutate(data, {
      onSuccess: () => form.reset()
    });
  };

  return (
    <>
      <AnimatedBackground />
      <div className="pt-32 pb-24 container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Contact Info & Map Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6 font-display">Our Locations</h1>
            <p className="text-lg text-muted-foreground mb-12">
              Visit any of our 5 campuses across Quebec. Each location offers the same quality education and career support.
            </p>

            {/* Collapsible Location Selector */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-primary mb-4">Select Campus Location</h2>
              
              {/* Location Buttons */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
                {locations.map((location: typeof locations[0], index: number) => (
                  <button
                    key={index}
                    onClick={() => setSelectedLocation(index)}
                    className={`p-3 rounded-lg border-2 transition-all text-sm font-medium ${
                      selectedLocation === index 
                        ? 'border-primary bg-primary text-white' 
                        : 'border-gray-200 hover:border-primary/50 hover:bg-primary/5'
                    }`}
                  >
                    {location.name.split(' ')[0]}
                  </button>
                ))}
              </div>

              {/* Selected Location Details */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedLocation}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100"
                >
                  <div className="h-64">
                    <iframe 
                      width="100%" 
                      height="100%" 
                      frameBorder="0" 
                      scrolling="no" 
                      marginHeight={0} 
                      marginWidth={0} 
                      src={locations[selectedLocation].mapUrl}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-primary mb-2">{locations[selectedLocation].name}</h3>
                    <div className="space-y-2">
                      <div className="flex items-start gap-3">
                        <MapPin size={18} className="text-accent mt-0.5 shrink-0" />
                        <p className="text-gray-600">{locations[selectedLocation].address}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Phone size={18} className="text-accent shrink-0" />
                        <p className="text-gray-600">{locations[selectedLocation].phone}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Clock size={18} className="text-accent shrink-0" />
                        <p className="text-gray-600">{locations[selectedLocation].hours}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100"
          >
            <h2 className="text-2xl font-bold text-primary mb-6">Send us a Message</h2>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Full Name</label>
                  <input
                    {...form.register("name")}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    placeholder="John Doe"
                  />
                  {form.formState.errors.name && (
                    <p className="text-xs text-red-500">{form.formState.errors.name.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Email Address</label>
                  <input
                    {...form.register("email")}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    placeholder="john@example.com"
                  />
                  {form.formState.errors.email && (
                    <p className="text-xs text-red-500">{form.formState.errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Phone Number</label>
                <input
                  {...form.register("phone")}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  placeholder="(555) 123-4567"
                />
                {form.formState.errors.phone && (
                  <p className="text-xs text-red-500">{form.formState.errors.phone.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Program of Interest</label>
                <select
                  {...form.register("programOfInterest")}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-white"
                >
                  <option value="">Select a program...</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Business">Business</option>
                  <option value="Technology">Technology</option>
                  <option value="Massage Therapy">Massage Therapy</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Message</label>
                <textarea
                  {...form.register("message")}
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                  placeholder="Tell us about your educational goals..."
                />
              </div>

              <button
                type="submit"
                disabled={isPending}
                className="w-full py-4 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-1 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed transition-all"
              >
                {isPending ? "Sending..." : "Submit Inquiry"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </>
  );
}
