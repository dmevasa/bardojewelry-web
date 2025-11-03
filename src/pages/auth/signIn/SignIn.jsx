import { CloudCog } from "lucide-react";
import React, { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { resendotp, signinuser, verifyotp } from "../../../Redux/Slice/Auth";
import { useNavigate } from "react-router-dom";

// Close Icon Component
const CloseIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

// OTP Input Component
const OTPInput = ({ length = 6, onComplete, onResend }) => {
  const [otp, setOtp] = useState(new Array(length).fill(""));
  const [resendTimer, setResendTimer] = useState(120);
  const inputRefs = useRef([]);
  const dispatch = useDispatch();
  const state = useSelector((state) => state.authdata);

  const resend = () => {
    dispatch(resendotp({ id: state?.authdata?.data?.id }));
  };

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const handleChange = (element, index) => {
    if (isNaN(element.value)) return false;

    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);

    if (element.nextSibling && element.value !== "") {
      element.nextSibling.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      if (otp[index] === "" && index > 0) {
        inputRefs.current[index - 1].focus();
      }
      setOtp([...otp.map((d, idx) => (idx === index ? "" : d))]);
    }
  };

  useEffect(() => {
    if (otp.every((digit) => digit !== "")) {
      onComplete(otp.join(""));
    }
  }, [otp, onComplete]);

  const handleResend = () => {
    setResendTimer(120);
    setOtp(new Array(length).fill("")); // Clear OTP inputs
    onResend();
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-center gap-2">
        {otp.map((data, index) => (
          <input
            key={index}
            ref={(el) => (inputRefs.current[index] = el)}
            type="text"
            maxLength="1"
            value={data}
            onChange={(e) => handleChange(e.target, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className="w-12 h-15 border-1 border-gray-300 focus:border-[#b4853e] rounded-md text-center text-lg font-semibold outline-none"
          />
        ))}
      </div>

      <div className="text-center">
        {resendTimer > 0 ? (
          <p className="text-gray-500 text-sm">
            Resend OTP in {formatTime(resendTimer)}
          </p>
        ) : (
          <button
            onClick={() => {
              handleResend();
              resend();
            }}
            className="text-[#b4853e] text-sm hover:underline"
          >
            Resend OTP
          </button>
        )}
      </div>
    </div>
  );
};

// OTP Verification Page
const OTPVerification = ({ email, onBack, onClose, isModal }) => {
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState("");
  const [otpValue, setOtpValue] = useState("");

  const dispatch = useDispatch();
  const state = useSelector((state) => state.authdata);
  const navigate = useNavigate();

  const payload = {
    otp: +otpValue,
    id: state?.authdata?.data?.id
  };

  // Check if OTP verification was successful
  useEffect(() => {
    if (state.verifyotpdata === true && isVerifying) {
      setIsVerifying(false);
      // Directly navigate to home page
      navigate("/");
      if (onClose) onClose();
    } else if (state.isError && isVerifying) {
      // Handle verification error
      setIsVerifying(false);
      setError("Invalid OTP. Please try again.");
    }
  }, [state.verifyotpdata, state.isError, isVerifying, navigate, onClose]);

  const otpverify = () => {
    if (otpValue.length === 6) {
      setIsVerifying(true);
      setError(""); // Clear any previous errors
      dispatch(verifyotp(payload));
    } else {
      setError("Please enter a valid 6-digit OTP");
    }
  };

  const handleResendOTP = () => {
    setError(""); // Clear errors on resend
    setOtpValue(""); // Clear OTP value
  };

  return (
    <div
      className={
        isModal
          ? "fixed inset-0 z-50 flex items-center justify-center bg-black/40"
          : "relative"
      }
    >
      <div className="bg-white w-[90%] max-w-lg rounded-sm shadow-lg relative p-6 animate-fadeIn">
        {isModal && (
          <button
            className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
            onClick={onClose}
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        )}

        <h2 className="text-[22px] text-gray-600 font-medium text-center mb-3">
          Verify OTP
        </h2>
        <p className="text-center text-gray-600 text-[13px] mb-6 font-medium">
          Enter the 6-digit code sent to <span className="font-bold">{email}</span>
        </p>

        {/* OTP Input */}
        <OTPInput
          onComplete={(val) => setOtpValue(val)}
          onResend={handleResendOTP}
        />

        {/* Error Message */}
        {error && <p className="text-red-500 text-sm text-center mt-3">{error}</p>}

        {/* Verify Button */}
        <button
          disabled={isVerifying || otpValue.length !== 6}
          onClick={otpverify}
          className="w-full bg-[#b4853e] text-white py-2 rounded-md hover:bg-[#996f2d] transition mt-6 disabled:opacity-50"
        >
          {isVerifying ? "Verifying..." : "Verify"}
        </button>

        {/* Back Button */}
        <button
          onClick={onBack}
          className="w-full mt-3 py-2 text-[#b4853e] hover:underline"
          disabled={isVerifying}
        >
          Back to Sign In
        </button>
      </div>
    </div>
  );
};

// Main Sign In Component
const SignIn = ({ open, onClose }) => {
  const [currentStep, setCurrentStep] = useState("signin");
  const [email, setEmail] = useState("");
  const [keepUpdates, setKeepUpdates] = useState(true);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  let [obj, setObj] = useState({});
  let dispatch = useDispatch();
  let state = useSelector((state) => state.authdata);
  const navigate = useNavigate();
  console.log(obj);

  const inputechange = (e) => {
    obj[e.target.name] = e.target.value;
    setObj({ ...obj });
  };

  // Check if signin was successful and move to OTP step
  useEffect(() => {
    // Only proceed when API call is complete and successful
    if (state.authdata && state.authdata.status === 200 && isLoading && currentStep === "signin" && !state.loading) {
      setIsLoading(false);
      setCurrentStep("otp");
    } else if (state.isError && isLoading && currentStep === "signin" && !state.loading) {
      // Handle signin error
      setIsLoading(false);
      setErrors({ email: "Sign in failed. Please try again." });
    }
  }, [state.authdata, state.isError, state.loading, isLoading, currentStep]);

  const signin = () => {
    setIsLoading(true);
    const payload = {
      ...obj,
      isnewslettersubscribed: keepUpdates, // ✅ add this field
    };
    dispatch(signinuser({obj:payload}));
  };

  const isModal = open !== undefined;

  if (isModal && !open) return null;

  // Email validation
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Handle Next button click
  const handleNext = () => {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0 && !isLoading) {
      signin(); // API call - will move to OTP step when API responds successfully
    }
  };

  // Handle Back from OTP
  const handleBackToSignIn = () => {
    setCurrentStep("signin");
    setErrors({});
    setIsLoading(false);
    // Clear OTP related state
    setOtpValue("");
  };

  // Handle final close
  const handleFinalClose = () => {
    setCurrentStep("signin");
    setEmail("");
    setErrors({});
    setIsLoading(false);
    setObj({});
    if (onClose) onClose();
  };

  // Render current step
  if (currentStep === "otp") {
    return (
      <OTPVerification
        email={email}
        onBack={handleBackToSignIn}
        onClose={handleFinalClose}
        isModal={isModal}
      />
    );
  }

  // Main Sign In Form
  return (
    <div
      className={
        isModal
          ? "fixed inset-0 z-50 flex items-center justify-center bg-black/40"
          : "relative"
      }
    >
      <div className="bg-white !w-[40%] rounded-sm shadow-lg relative p-6 animate-fadeIn">
        {/* Close button (only for modal) */}
        {isModal && (
          <button
            className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
            onClick={onClose}
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        )}

        {/* Title */}
        <h2
          className="text-[22.4px] text-[#333] font-medium text-center mb-3"
          style={{ wordSpacing: "4px" }}
        >
          Login or Signup
        </h2>
        <p
          style={{ wordSpacing: "4px" }}
          className="text-center text-[#000000] text-[14px] mb-4 font-medium"
        >
          Please submit your email address to continue
        </p>

        {/* Google Sign In */}
        <button
          disabled={true}
          className="w-[50%] mx-auto flex items-center justify-center gap-2 border border-gray-200 rounded-md py-2 mb-3 hover:bg-blue-50 hover:border-blue-200 disabled:opacity-50 transition cursor-pointer"
        >
          <img
            src="https://www.svgrepo.com/show/355037/google.svg"
            alt="Google"
            className="w-5 h-5"
          />
          Sign in with Google
        </button>

        {/* Divider */}
        <div className="flex items-center my-3">
          <div className="flex-grow border-t border-gray-200"></div>
          <span className="px-2 text-gray-400 text-sm">or</span>
          <div className="flex-grow border-t border-gray-200"></div>
        </div>

        {/* Email Input */}
        <div className="relative mb-3">
          <input
            type="text"
            id="email"
            name="email"
            value={obj.email ?? ''}
            onChange={(e) => {
              setEmail(e.target.value);
              inputechange(e);
              if (errors.email) {
                setErrors({ ...errors, email: "" });
              }
            }}
            disabled={isLoading}
            className={`peer w-full border rounded-md py-3 px-3 text-sm focus:outline-none 
              transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed
              ${
                errors.email
                  ? "border-red-500 focus:border-red-500"
                  : "border-gray-200 focus:border-[#b4853e]"
              }`}
            placeholder=" "
          />
          <label
            htmlFor="email"
            className={`absolute outline-none transition-all duration-200 bg-white px-1 pointer-events-none
              ${
                email || errors.email
                  ? "-top-2 left-2 text-xs"
                  : "top-3 left-3 text-sm peer-focus:-top-2 peer-focus:left-2 peer-focus:text-xs"
              }
              ${
                errors.email
                  ? "text-red-500"
                  : email
                  ? "text-[#b4853e]"
                  : "text-gray-500 peer-focus:text-[#b4853e]"
              }`}
          >
            Email
          </label>
          {errors.email && (
            <p className="text-red-500 text-xs mt-1">{errors.email}</p>
          )}
        </div>

        {/* Checkbox */}
        <label className="flex items-center gap-2 text-sm mb-4">
          <input
            type="checkbox"
            className="accent-[#b4853e]"
            checked={keepUpdates}
            onChange={(e) => setKeepUpdates(e.target.checked)}
            disabled={isLoading}
          />
          Keep up with our latest news and events.
        </label>

        {/* Next button */}
        <button
          onClick={handleNext}
          disabled={isLoading}
          className="w-full bg-[#b4853e] text-white py-2 rounded-md hover:bg-[#996f2d] transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? "Sending OTP..." : "Next"}
        </button>
      </div>
    </div>
  );
};

export default SignIn;