"use client";

import { startTransition, useEffect, useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { UserIcon, MailIcon, PhoneIcon, Barcode, CalendarIcon, ClockIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import ActionButton from "@/components/common/action-button";
import { formatTimestamp } from "@/utils/format-timestamp";
import { Book } from "@/lib/db/schema";
import { getBooking } from "@/actions/booking";

interface BookViewSheetProps {
  id: string;
}

export default function BookViewSheet({ id }: BookViewSheetProps) {
  const [booking, setBooking] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBooking(id).then((response) => {
      if (response.error) console.log("Error fetching booking", response.error);

      startTransition(() => {
        setBooking(response.data);
        setLoading(false);
      });
    });
  }, [id]);

  return (
    <Sheet>
      <SheetTrigger asChild>
        <ActionButton title="View" />
      </SheetTrigger>

      <SheetContent className="sm:max-w-lg md:max-w-xl overflow-y-auto bg-white">
        <SheetHeader className="mb-6 pb-4 border-b">
          <SheetTitle className="text-2xl font-bold text-gray-900">Booking Details</SheetTitle>
          {booking && (
            <Badge variant="outline" className="w-fit text-xs font-mono">
              ID: {id}
            </Badge>
          )}
        </SheetHeader>

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : booking ? (
          <div className="space-y-6">

            {/* ---- CUSTOMER DETAILS ---- */}
            <Section title="Customer Information" icon={<UserIcon size={18} />}>
              <InfoRow icon={<UserIcon size={16} />} label="Full Name" value={booking.full_name} />
              <InfoRow icon={<MailIcon size={16} />} label="Email Address" value={booking.email_address} />
              <InfoRow icon={<PhoneIcon size={16} />} label="Phone Number" value={booking.phone_number} />
            </Section>

            {/* ---- BOOKING INFO ---- */}
            <Section title="Booking Details" icon={<Barcode size={18} />}>
              <InfoRow
                icon={<Barcode size={16} />}
                label="Quantity"
                value={booking.quantity || "Not provided"}
              />
               <InfoRow
                icon={<Barcode size={16} />}
                label="Product Name"
                value={booking.product_name || "Not provided"}
              />
            </Section>

            {/* ---- TIMELINE ---- */}
            <Section title="Timeline" icon={<CalendarIcon size={18} />}>
              <InfoRow
                icon={<CalendarIcon size={16} />}
                label="Created At"
                value={formatTimestamp((booking as any).created_at)}
              />
              <InfoRow
                icon={<ClockIcon size={16} />}
                label="Last Updated"
                value={formatTimestamp((booking as any).updated_at)}
              />
            </Section>

          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-64 text-gray-500">
            <p>No booking found</p>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

/* ---------- Reusable Components ---------- */

function Section({ title, icon, children }: any) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        {icon}
        <h4 className="text-lg font-semibold text-gray-900">{title}</h4>
      </div>
      <div className="pl-1 space-y-2">{children}</div>
    </div>
  );
}

function InfoRow({ icon, label, value }: any) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 border">
      <span className="text-gray-600">{icon}</span>
      <div>
        <p className="text-xs uppercase tracking-wide text-gray-500">{label}</p>
        <p className="font-semibold text-gray-900">{value}</p>
      </div>
    </div>
  );
}
