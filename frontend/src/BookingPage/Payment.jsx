import "./Payment.css";

export default function Payment({ onNext, onPrev }) {
  return (
    <div className="card">
      <h2>Select Card</h2>

      <div className="payment-methods">
        <div className="method">PayPal</div>
        <div className="method">Visa</div>
        <div className="method">Mastercard</div>
      </div>

      <div className="actions">
        <button onClick={onPrev}>← Back</button>
        <button className="primary" onClick={onNext}>
          Pay & Continue →
        </button>
      </div>
    </div>
  );
}
