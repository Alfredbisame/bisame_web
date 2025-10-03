"use client";
import PhoneNumberInput from "./PhoneNumberInput";
import PasswordInput from "./PasswordInput";
import SubmitButton from "./SubmitButton";
import { useSignInForm } from "./useSignInForm";

const SignInForm: React.FC = () => {
  const {
    phoneNumber,
    setPhoneNumber,
    password,
    setPassword,
    showPassword,
    handleSubmit,
    togglePasswordVisibility,
    isMutating,
  } = useSignInForm();

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="text-center space-y-3 mb-8">
        <div className="relative">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
            Welcome Back!
          </h2>
          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full"></div>
        </div>
        <p className="text-gray-600 text-sm font-medium">
          Ready to continue your journey on <span className="text-blue-600 font-semibold">Bisame</span>
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <PhoneNumberInput
          value={phoneNumber}
          onChange={setPhoneNumber}
          disabled={isMutating}
        />
        <PasswordInput
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          showPassword={showPassword}
          onToggleShowPassword={togglePasswordVisibility}
          disabled={isMutating}
        />
        <SubmitButton 
          isLoading={isMutating} 
          text="SIGN IN" 
          loadingText="Signing in..." 
        />
      </form>
    </div>
  );
};

export default SignInForm;