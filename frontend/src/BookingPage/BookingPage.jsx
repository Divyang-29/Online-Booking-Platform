import { useState } from "react";
import Stepper from "./Stepper";
import BookingDetails from "./BookingDetails";
import GuestInformation from "./GuestInformation";
import Payment from "./Payment";
import Confirmation from "./Confirmation";
import "./BookingPage.css";

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [bookingId, setBookingId] = useState(null);

  const next = () => setStep((prev) => prev + 1);
  const prev = () => setStep((prev) => prev - 1);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-box">
            <h1>Booking Details</h1>
            <p>
              Home <span>&gt;</span> <strong>Booking</strong>
            </p>
          </div>
        </div>
      </section>
      <div className="booking-page">
        <Stepper step={step} />

        {step === 1 && (
          <BookingDetails onNext={next} setBookingId={setBookingId} />
        )}
        {step === 2 && (
          <GuestInformation bookingId={bookingId} onNext={next} onPrev={prev} />
        )}
        {step === 3 && <Payment onNext={next} onPrev={prev} />}
        {step === 4 && <Confirmation />}
      </div>
    </>
  );
}
