import { useRef, useState } from "react";
import "./OTPVerification.css";
import verifyImage from "../assets/verify1.png";

const OTP_LENGTH = 6;

export default function OTPVerification() {
  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(""));
  const inputRefs = useRef([]);

  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const updated = [...otp];
    updated[index] = value;
    setOtp(updated);

    if (value && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handleVerify = () => {
    alert("OTP : " + otp.join(""));
  };

  return (
    <div className="otp-container">
      {/* Left Side */}

      <div className="left-panel">
        <img
          src={verifyImage}
          alt="Verification"
          className="verification-image"
        />
      </div>

      {/* Right Side */}

      <div className="right-panel">

        <div
         className="back-btn"
         onClick={() => window.history.back()}
>
         ← Back to Login
        </div>
        <h2>Verify your email</h2>

        <p className="description">
          We've sent a 6-digit OTP to
          <br />
          <strong>jhondoe521@gmail.com</strong>
          <br />
          Enter the code below to continue.
        </p>

        <div className="otp-boxes">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              value={digit}
              maxLength={1}
              onChange={(e) =>
                handleChange(e.target.value, index)
              }
              onKeyDown={(e) =>
                handleKeyDown(e, index)
              }
            />
          ))}
        </div>

        <p className="resend">
          Didn't receive the code?
          <span> Resend OTP (00:40)</span>
        </p>

        <button onClick={handleVerify}>
          Verify & Continue
        </button>

      </div>
    </div>
  );
}