"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarIcon, X, Loader2 } from "lucide-react";
import { format } from "date-fns";
import { enUS } from "date-fns/locale";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { useAuth } from "@clerk/nextjs";
import { SignInButton } from "@clerk/nextjs";
import { cn } from "@/lib/utils";

interface DemoBookingModalProps {
  open: boolean;
  onClose: () => void;
  productId: string;
  productName: string;
}

export default function DemoBookingModal({
  open,
  onClose,
  productId,
  productName,
}: DemoBookingModalProps) {
  const { isSignedIn } = useAuth();
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (!date) return;
    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/demo-booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId,
          scheduledDate: date.toISOString(),
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to book demo");
      }

      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setDate(undefined);
    setSuccess(false);
    setError("");
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={handleClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
            className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 z-10"
          >
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 p-1 rounded-full hover:bg-muted transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {success ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <CalendarIcon className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-lg font-heading font-semibold">
                  Booking Successful!
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Demo for <strong>{productName}</strong> on{" "}
                  <strong>
                    {date && format(date, "EEEE, MMMM d, yyyy", { locale: enUS })}
                  </strong>{" "}
                  has been confirmed. Our team will contact you.
                </p>
                <Button
                  onClick={handleClose}
                  className="mt-6 bg-primary text-primary-foreground"
                >
                  Close
                </Button>
              </div>
            ) : (
              <>
                <h3 className="text-lg font-heading font-semibold mb-1">
                  Book a Demo
                </h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Select a date for the demo of{" "}
                  <span className="font-medium text-foreground">
                    {productName}
                  </span>
                </p>

                {!isSignedIn ? (
                  <div className="text-center py-6">
                    <p className="text-sm text-muted-foreground mb-4">
                      Please sign in to book a demo.
                    </p>
                    <SignInButton mode="modal">
                      <Button className="bg-primary text-primary-foreground">
                        Sign In / Register
                      </Button>
                    </SignInButton>
                  </div>
                ) : (
                  <>
                    <div className="flex justify-center mb-6">
                      <Popover>
                        <PopoverTrigger className={cn(
                          "flex w-full items-center justify-start gap-2 rounded-lg border border-input bg-background px-4 py-2 text-left text-sm font-normal hover:bg-accent hover:text-accent-foreground transition-colors",
                          !date && "text-muted-foreground"
                        )}>
                          <CalendarIcon className="h-4 w-4" />
                          {date ? (
                            format(date, "EEEE, MMMM d, yyyy", { locale: enUS })
                          ) : (
                            <span>Pick a demo date</span>
                          )}
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={date}
                            onSelect={setDate}
                            disabled={(date) =>
                              date < today ||
                              date.getDay() === 0 ||
                              date.getDay() === 6
                            }
                          />
                        </PopoverContent>
                      </Popover>
                    </div>

                    {error && (
                      <p className="text-sm text-destructive mb-4 text-center">
                        {error}
                      </p>
                    )}

                    <Button
                      onClick={handleSubmit}
                      disabled={!date || submitting}
                      className="w-full bg-primary text-primary-foreground font-semibold"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        "Confirm Demo Booking"
                      )}
                    </Button>
                  </>
                )}
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
