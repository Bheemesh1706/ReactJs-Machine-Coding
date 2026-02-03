import React, { useRef, useState } from "react";

const deepCopy = (val) => JSON.parse(JSON.stringify(val));
function OTPInput({ onChangeOTP }) {
  const length = 4; // Total number of OTP input boxes
  const [otp, setOTP] = useState(Array(length).fill("")); // State to store each digit
  const inputsRef = useRef([]); // Array of input refs to control focus


  const focusInput = (index) => {
    if (inputsRef.current[index]) {
      inputsRef.current[index].focus();
    }
    // TODO: Focus the input element at the specified index
  };

  const callBack = () => {
    const isValidOtp = otp.every((val) => val >= 0 && val <= 9);

    if (isValidOtp)
      onChangeOTP(otp.join());
  }

  const handleChange = (e, index) => {
    const value = Number(e.target.value);
    if (e.key != 'Backspace' && value >= 0 && value <= 9) {
      const temp = deepCopy(otp);
      temp[index] = value;
      setOTP(temp);
      if (index <= 2)
        focusInput(index + 1);
      callBack();
    }
    // TODO: Implement value validation, state update, auto-focus, and OTP completion check
  };


  const handleKeyDown = (e, index) => {
    // TODO: Handle backspace behavior for navigation
    if (e.key == 'Backspace') {
      e.preventDefault();
      const temp = deepCopy(otp);
      temp[index] = '';
      setOTP(temp);
      if (index >= 0)
        focusInput(index - 1);
    }

  };


  const handlePaste = (e) => {
    // TODO: Extract numeric values from pasted string and update inputs accordingly
    const cilpBoardText = e.clipboardData.getData('Text');
    const temp = deepCopy(otp);
    if (temp.length <= 4) {
      cilpBoardText.split('').forEach((val, ind) => {
        temp[ind] = val;
      });
      setOTP(temp);
    }
    callBack();
  };

  // Render the OTP input fields
  return (
    <div onPaste={handlePaste}>
      {otp.map((digit, index) => (
        <input
          key={index}
          ref={(el) => (inputsRef.current[index] = el)} // Save input ref for focus management
          type="text" // Use text input for better control over formatting
          maxLength="1" // Limit to 1 character per input
          inputMode="numeric" // Show numeric keyboard on mobile devices
          value={digit} // Controlled input tied to state
          onChange={(e) => handleChange(e, index)} // Handle typing
          onKeyDown={(e) => handleKeyDown(e, index)} // Handle backspace
          style={{
            width: "40px",
            height: "40px",
            fontSize: "20px",
            textAlign: "center",
            marginRight: "10px"
          }}
        />
      ))}
    </div>
  );
}

export default OTPInput;
