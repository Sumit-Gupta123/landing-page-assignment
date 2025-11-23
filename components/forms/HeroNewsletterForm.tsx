"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { ArrowRight, Check } from "lucide-react";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const formSchema = z.object({
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
});

export function HeroNewsletterForm() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log("Form submitted:", values);
    alert(`Newsletter submitted for: ${values.email}`);
    form.reset();
  }

  return (
    <div className="w-full max-w-md space-y-4">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col sm:flex-row gap-3 w-full"
        >
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="flex-1">
                <FormControl>
                  <Input
                    {...field}
                    suppressHydrationWarning
                    className="h-12 rounded-md border-gray-300 focus-visible:ring-[#1959AC]"
                  />
                </FormControl>
                <FormMessage className="text-red-500 text-xs mt-1" />
              </FormItem>
            )}
          />
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            {/* ✅ UPDATED BUTTON STYLING */}
            <Button
              type="submit"
              className="w-full sm:w-auto h-12 bg-[#1959AC] hover:bg-[#0546D2] text-white font-semibold transition-all duration-300 flex items-center gap-2 px-6"
            >
              Submit
              <ArrowRight className="h-4 w-4" />
            </Button>
          </motion.div>
        </form>
      </Form>

      {/* Trust Signal */}
      <div className="flex items-center gap-2 text-brand-text font-sans font-semibold">
        <div className="flex items-center justify-center h-6 w-6 rounded-full bg-[#1959AC] shrink-0">
          <Check className="h-4 w-4 text-white" strokeWidth={3} />
        </div>
        <span className="text-sm">No credit card required!</span>
      </div>
    </div>
  );
}