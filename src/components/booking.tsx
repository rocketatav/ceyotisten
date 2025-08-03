"use client";

import { useState, useMemo, useEffect } from "react";
import { format, addMinutes, setHours, setMinutes, isBefore, isEqual, isPast, startOfDay } from "date-fns";
import { Calendar as CalendarIcon, CheckCircle2 } from "lucide-react";

import { cn } from "@/lib/utils";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

// Helper to create dates safely on the client
const getInitialClientDate = (hour: number, minute: number) => {
  const date = new Date();
  return setMinutes(setHours(date, hour), minute);
};


export function Booking() {
  const [bookedSlots, setBookedSlots] = useState<Date[]>([]);
  
  useEffect(() => {
    // Initialize booked slots on client mount to avoid hydration mismatch
    setBookedSlots([
      getInitialClientDate(10, 0),
      getInitialClientDate(14, 30),
    ]);
  }, []);

  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<Date | null>(null);
  const { toast } = useToast();

  const timeSlots = useMemo(() => {
    if (!date) return [];
    
    const startOfSelectedDate = startOfDay(date);
    const now = new Date();

    const startTime = setMinutes(setHours(startOfSelectedDate, 9), 0);
    const endTime = setMinutes(setHours(startOfSelectedDate, 17), 0);

    const slots = [];
    let currentTime = startTime;
    while (isBefore(currentTime, endTime)) {
      slots.push(currentTime);
      currentTime = addMinutes(currentTime, 30);
    }
    return slots.filter(slot => !isPast(slot) || isEqual(startOfDay(slot), startOfDay(now)));
  }, [date]);

  const isSlotBooked = (slot: Date) => {
    return bookedSlots.some((bookedSlot) => isEqual(slot, bookedSlot));
  };
  
  const handleDateSelect = (selectedDate: Date | undefined) => {
    setDate(selectedDate);
    setSelectedTime(null);
  };

  const handleBooking = () => {
    if (selectedTime) {
      setBookedSlots((prev) => [...prev, selectedTime]);
      toast({
        title: "Appointment Booked!",
        description: (
          <div className="flex items-center gap-2">
            <CheckCircle2 className="text-green-500" />
            <span>{`Confirmed for ${format(selectedTime, "eeee, MMMM do 'at' h:mm a")}.`}</span>
          </div>
        )
      });
      setSelectedTime(null);
    }
  };

  return (
    <section id="booking" className="w-full py-12 md:py-24 lg:py-32 bg-white">
      <div className="container px-6 md:px-10">
        <Card className="max-w-4xl mx-auto shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold tracking-tighter sm:text-5xl">Book Your Consultation</CardTitle>
            <CardDescription className="md:text-xl">
              Select a date and time that works for you.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
              <div className="flex justify-center">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={handleDateSelect}
                  disabled={(date) => isPast(date) && !isEqual(startOfDay(date), startOfDay(new Date()))}
                  className="rounded-md border"
                />
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">
                  Available Slots for {date ? format(date, "MMMM do, yyyy") : "..."}
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {timeSlots.length > 0 ? (
                    timeSlots.map((slot, index) => {
                      const booked = isSlotBooked(slot);
                      return (
                        <Button
                          key={index}
                          variant={isEqual(slot, selectedTime) ? "default" : "outline"}
                          disabled={booked}
                          onClick={() => setSelectedTime(slot)}
                        >
                          {format(slot, "h:mm a")}
                        </Button>
                      );
                    })
                  ) : (
                    <p className="text-muted-foreground col-span-3">No available slots for this day.</p>
                  )}
                </div>
                <Button
                  className="w-full"
                  size="lg"
                  disabled={!selectedTime}
                  onClick={handleBooking}
                >
                  Confirm Appointment
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
