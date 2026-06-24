"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { toast } from "sonner";
import { subscriberSchema } from "@/form-schemas/subscriber";
import { createSubscriber } from "@/actions/subscriber";

type SubscriberValues = z.infer<typeof subscriberSchema>;

export default function Subscriber() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SubscriberValues>({
    resolver: zodResolver(subscriberSchema),
  });

  const onSubmit = async (data: SubscriberValues) => {
    try {
      const response = await createSubscriber(data);

      if (response.error) {
        let errorText = "An error occurred while submitting your Subscriber.";
        if (Array.isArray(response.msg)) {
          errorText = response.msg.map((err: any) => err.message).join(", ");
        } else if (typeof response.msg === "string") {
          errorText = response.msg;
        }
        toast.error(errorText);
      } else {
        toast.success("Thank you for subscribing to our updates!");
        reset();
      }
    } catch (error) {
      console.error("Form submission error:", error);
      toast.error("An unexpected error occurred. Please try again.");
    }
  };

  return (
    <div className=" flex gap-4 mb-12">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col-reverse md:flex-row items-center gap-4 w-full"
      >
        <Button
          type="submit"
          variant="outline"
          className="border-2 border-gray-900 w-86 font-twcen text-gray-900 font-bold text-lg md:text-xl px-4 py-2 hover:bg-gray-100 bg-transparent"
          disabled={isSubmitting}
        >
          MEMBER SUBSCRIBE FOR UPDATES
        </Button>

        <div className="flex items-center gap-2">
          <label className="text-gray-700 font-bold mb-1">EMAIL:</label>
          <Input
            type="email"
            placeholder="Enter your email"
            className="border-2 border-gray-900 md:w-96 text-sm md:text-base placeholder:text-gray-400"
            {...register("mail")} // ✅ must match schema
            disabled={isSubmitting}
          />
          {errors.mail && (
            <p className="text-red-500 text-[11px] mt-1">{errors.mail.message}</p>
          )}
        </div>
      </form>
    </div>
  );
}
