import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { ArrowLeft, ArrowRight, CheckCircle } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { apiRequest } from "@/lib/queryClient";

import sectionBg from "@assets/IMG_4375_1768312127532.jpeg";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  role: z.string().min(1, "Please select a role"),
  message: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export function GetInvolvedSection() {
  const { content, isRTL, language } = useLanguage();
  const { getInvolved } = content;
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      role: "",
      message: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      await apiRequest("POST", "/api/contact", data);
      setIsSubmitted(true);
      form.reset();
    } catch (error) {
      console.error("Submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <section 
      id="get-involved" 
      className="relative py-16 sm:py-20 md:py-32 overflow-hidden"
      data-testid="get-involved-section"
    >
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${sectionBg})` }}
      />
      <div className="absolute inset-0 bg-[#0a2a3a]/80" />

      <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className={`mb-12 ${isRTL ? 'text-right' : 'text-left'}`}>
          {/* Featured Quote */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-[#D4A847] text-xl sm:text-2xl lg:text-3xl font-light italic mb-6"
          >
            {getInvolved.quote}
          </motion.p>
          
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-5"
          >
            {getInvolved.title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="text-lg sm:text-xl text-white/80 leading-relaxed max-w-2xl"
          >
            {getInvolved.subtitle}
          </motion.p>
        </div>

        {isSubmitted ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="py-12 text-center"
          >
            <CheckCircle className="w-16 h-16 mx-auto text-[#D4A847] mb-4" />
            <p className="text-lg font-medium text-white">
              {getInvolved.successMessage}
            </p>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          >
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem className={isRTL ? 'text-right' : 'text-left'}>
                      <FormLabel className="text-white">{getInvolved.formFields.name.label}</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder={getInvolved.formFields.name.placeholder} 
                          className={`border-white/30 bg-white/10 text-white placeholder:text-white/50 ${isRTL ? 'text-right' : 'text-left'}`}
                          {...field} 
                          data-testid="input-name"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem className={isRTL ? 'text-right' : 'text-left'}>
                      <FormLabel className="text-white">{getInvolved.formFields.email.label}</FormLabel>
                      <FormControl>
                        <Input 
                          type="email"
                          placeholder={getInvolved.formFields.email.placeholder} 
                          className={`border-white/30 bg-white/10 text-white placeholder:text-white/50 ${isRTL ? 'text-right' : 'text-left'}`}
                          dir="ltr"
                          {...field}
                          data-testid="input-email"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="role"
                  render={({ field }) => (
                    <FormItem className={isRTL ? 'text-right' : 'text-left'}>
                      <FormLabel className="text-white">{getInvolved.formFields.role.label}</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger className="border-white/30 bg-white/10 text-white" data-testid="select-role">
                            <SelectValue placeholder={language === 'ar' ? 'اختر' : 'Select'} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {getInvolved.formFields.role.options.map((option) => (
                            <SelectItem key={option} value={option}>
                              {option}
                            </SelectItem>
                          ))}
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
                    <FormItem className={isRTL ? 'text-right' : 'text-left'}>
                      <FormLabel className="text-white">{getInvolved.formFields.message.label}</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder={getInvolved.formFields.message.placeholder}
                          className={`resize-none border-white/30 bg-white/10 text-white placeholder:text-white/50 ${isRTL ? 'text-right' : 'text-left'}`}
                          rows={4}
                          {...field}
                          data-testid="input-message"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  size="lg"
                  className="w-full bg-[#D4A847] text-[#0a2a3a] hover:bg-[#c49a3d] font-semibold group"
                  disabled={isSubmitting}
                  data-testid="button-submit"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      {language === 'ar' ? 'جاري الإرسال...' : 'Submitting...'}
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      {getInvolved.cta}
                      <ArrowIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  )}
                </Button>
              </form>
            </Form>
          </motion.div>
        )}
      </div>
    </section>
  );
}
