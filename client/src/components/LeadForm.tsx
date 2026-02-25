import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreateLead } from "@/hooks/use-leads";
import { insertLeadSchema } from "@shared/schema";
import { type LeadInput } from "@shared/routes";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

export function LeadForm() {
  const mutation = useCreateLead();
  
  const form = useForm<LeadInput>({
    resolver: zodResolver(insertLeadSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      programOfInterest: "",
      message: "",
    },
  });

  const onSubmit = (data: LeadInput) => {
    mutation.mutate(data, {
      onSuccess: () => form.reset(),
    });
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-xl shadow-primary/5 border border-primary/10">
      <h3 className="text-2xl font-bold text-primary mb-6 font-display">Get More Information</h3>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-foreground/80">Full Name</FormLabel>
                <FormControl>
                  <Input placeholder="John Doe" {...field} className="h-12 bg-gray-50 border-gray-200 focus:border-primary focus:ring-primary/20 rounded-lg" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-foreground/80">Email</FormLabel>
                  <FormControl>
                    <Input placeholder="john@example.com" {...field} className="h-12 bg-gray-50 border-gray-200 focus:border-primary focus:ring-primary/20 rounded-lg" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-foreground/80">Phone</FormLabel>
                  <FormControl>
                    <Input placeholder="(555) 123-4567" {...field} className="h-12 bg-gray-50 border-gray-200 focus:border-primary focus:ring-primary/20 rounded-lg" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="programOfInterest"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-foreground/80">Program of Interest</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value ?? ""}>
                  <FormControl>
                    <SelectTrigger className="h-12 bg-gray-50 border-gray-200 focus:border-primary focus:ring-primary/20 rounded-lg">
                      <SelectValue placeholder="Select a program" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="Massage Therapy">Massage Therapy</SelectItem>
                    <SelectItem value="Medical Office Assistant">Medical Office Assistant</SelectItem>
                    <SelectItem value="Accounting">Accounting & Payroll</SelectItem>
                    <SelectItem value="Architectural Design">Architectural Design</SelectItem>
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
                <FormLabel className="text-foreground/80">Message (Optional)</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Tell us about your career goals..."
                    className="min-h-[100px] bg-gray-50 border-gray-200 focus:border-primary focus:ring-primary/20 rounded-lg resize-none"
                    {...field}
                    value={field.value ?? ""}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button 
            type="submit" 
            className="w-full h-12 text-base font-semibold bg-accent hover:bg-accent/90 text-white shadow-lg shadow-accent/20 rounded-lg mt-4"
            disabled={mutation.isPending}
          >
            {mutation.isPending ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Submitting...
              </>
            ) : (
              "Request Information"
            )}
          </Button>
          
          <p className="text-xs text-muted-foreground text-center mt-4">
            By submitting this form, you agree to receive communications from MCG Career College.
          </p>
        </form>
      </Form>
    </div>
  );
}
