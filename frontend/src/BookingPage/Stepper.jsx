import "./Stepper.css";

export default function Stepper({ step }) {
  const steps = [
    "Booking Details",
    "Guest Information",
    "Payment",
    "Confirmation"
  ];

  return (
    <div className="stepper">
      {steps.map((label, index) => {
        const stepNumber = index + 1;
        return (
          <div key={index} className="step">
            <div className={`circle ${step >= stepNumber ? "active" : ""}`}>
              {stepNumber}
            </div>
            <span>{label}</span>
          </div>
        );
      })}
    </div>
  );
}
