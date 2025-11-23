"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const formSchema = z.object({
  name: z.string().optional(),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().optional(),
  timeFrame: z.string().min(1, "Please select a time frame"),
  size: z.string().min(1, "Please select a size"),
  quantity: z.string().min(1, "Please select a quantity"),
  description: z.string().min(1, "Project description is required"),
});

export function SectionEight() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      description: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    alert("Quote Request Submitted!");
  }

  return (
    <section className="w-full py-16 lg:py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 lg:px-16 max-w-5xl">
        
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading font-bold text-[#222222] text-3xl md:text-4xl text-center mb-12 tracking-tight"
        >
          REQUEST A QUOTE
        </motion.h2>

        {/* Form Section */}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            {/* Grid Layout: Ensures equal width columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              
              {/* (i) Name */}
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel className="text-[#222222] font-sans font-semibold">Name</FormLabel>
                    <FormControl>
                      {/* ✅ Added w-full */}
                      <Input placeholder="Enter your name" {...field} className="w-full bg-gray-50 border-gray-200" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* (ii) Email */}
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel className="text-[#222222] font-sans font-semibold">Email</FormLabel>
                    <FormControl>
                      {/* ✅ Added w-full */}
                      <Input placeholder="Enter your email" {...field} className="w-full bg-gray-50 border-gray-200" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* (iii) Phone number */}
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel className="text-[#222222] font-sans font-semibold">Phone number</FormLabel>
                    <FormControl>
                      {/* ✅ Added w-full */}
                      <Input placeholder="Enter your phone" {...field} className="w-full bg-gray-50 border-gray-200" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* (iv) Time Frame Dropdown */}
              <FormField
                control={form.control}
                name="timeFrame"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel className="text-[#222222] font-sans font-semibold">
                      Time Frame <span className="text-red-500">*</span>
                    </FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        {/* ✅ Added w-full to SelectTrigger */}
                        <SelectTrigger className="w-full bg-gray-50 border-gray-200 text-gray-500">
                          <SelectValue placeholder="Choose Time Frame" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="1-week">1 Week</SelectItem>
                        <SelectItem value="1-month">1 Month</SelectItem>
                        <SelectItem value="3-months">3 Months</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* (v) Size Dropdown */}
              <FormField
                control={form.control}
                name="size"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel className="text-[#222222] font-sans font-semibold">
                      Size <span className="text-red-500">*</span>
                    </FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        {/* ✅ Added w-full to SelectTrigger */}
                        <SelectTrigger className="w-full bg-gray-50 border-gray-200 text-gray-500">
                          <SelectValue placeholder="Choose size" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="small">Small</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="large">Large</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* (vi) Quantity Dropdown */}
              <FormField
                control={form.control}
                name="quantity"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel className="text-[#222222] font-sans font-semibold">
                      Quantity <span className="text-red-500">*</span>
                    </FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        {/* ✅ Added w-full to SelectTrigger */}
                        <SelectTrigger className="w-full bg-gray-50 border-gray-200 text-gray-500">
                          <SelectValue placeholder="Choose Quantity" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="10-50">10 - 50</SelectItem>
                        <SelectItem value="50-100">50 - 100</SelectItem>
                        <SelectItem value="100+">100+</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* (vii) Please describe your project - EXCEPTION: Full Width (md:col-span-2) */}
              <div className="md:col-span-2 w-full">
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem className="w-full">
                      <FormLabel className="text-[#222222] font-sans font-semibold">
                        Please describe your project <span className="text-red-500">*</span>
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Choose your project type"
                          className="w-full bg-gray-50 border-gray-200 min-h-[120px] resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

            </div>

            {/* Agreement Statement */}
            <div className="text-center pt-2">
              <p className="text-sm text-gray-500 font-sans">
                By submitting this form you agree to our{" "}
                <a href="#" className="underline text-[#1959AC] hover:text-[#0546D2]">Terms of Service</a>
                {" "}and{" "}
                <a href="#" className="underline text-[#1959AC] hover:text-[#0546D2]">Privacy Policy</a>.
              </p>
            </div>

            {/* Button */}
            <div className="flex justify-center pt-4">
              <Button
                type="submit"
                className="bg-[#1959AC] hover:bg-[#0546D2] text-white font-sans font-bold text-base h-12 px-8 rounded-md transition-all duration-300 flex items-center gap-2"
              >
                Lorem Ipsum
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>

          </form>
        </Form>
      </div>
    </section>
  );
}