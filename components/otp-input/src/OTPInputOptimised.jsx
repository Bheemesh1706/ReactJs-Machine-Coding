import React, { useRef, useState, useEffect } from "react";
import "../styles.css";

function OTPInput({ onChangeOTP }) {
  const length = 4;
  const [otp, setOtp] = useState(Array(length).fill(""));
  const inputsRef = useRef([]);

  const focusInput = (index) => {
    if (inputsRef.current[index]) {
      inputsRef.current[index].focus();
    }
  };

  /** call parent callback whenever OTP is complete */
  useEffect(() => {
    if (otp.every((digit) => digit !== "")) {
      onChangeOTP(otp.join(""));
    }
  }, [otp]);

  const handleChange = (e, idx) => {
    const value = e.target.value.replace(/\D/g, ""); // only digits

    if (!value) return;

    setOtp((prev) => {
      const updated = [...prev];
      updated[idx] = value;

      if (idx < length - 1) focusInput(idx + 1);

      return updated;
    });
  };

  const handleKeyDown = (e, idx) => {
    if (e.key === "Backspace") {
      e.preventDefault();

      setOtp((prev) => {
        const updated = [...prev];

        if (updated[idx] === "" && idx > 0) {
          focusInput(idx - 1);
        }

        updated[idx] = "";
        return updated;
      });
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const text = e.clipboardData.getData("text").replace(/\D/g, "");

    if (!text) return;

    const digits = text.slice(0, length).split("");

    setOtp((prev) => {
      const updated = [...prev];

      digits.forEach((digit, i) => {
        updated[i] = digit;
      });

      const nextIndex = digits.length < length ? digits.length : length - 1;
      focusInput(nextIndex);

      return updated;
    });
  };

  return (
    <div onPaste={handlePaste}>
      {otp.map((digit, index) => (
        <input
          key={index}
          ref={(el) => (inputsRef.current[index] = el)}
          type="text"
          maxLength="1"
          inputMode="numeric"
          value={digit}
          onChange={(e) => handleChange(e, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          style={{
            width: "40px",
            height: "40px",
            fontSize: "20px",
            textAlign: "center",
            marginRight: "10px",
          }}
        />
      ))}
    </div>
  );
}

export default OTPInput;
