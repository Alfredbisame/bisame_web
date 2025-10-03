import React from "react";
import PhoneInput from "react-phone-number-input";

interface PhoneNumberInputProps {
  value: string | undefined;
  onChange: (value: string | undefined) => void;
  disabled?: boolean;
}

const PhoneNumberInput: React.FC<PhoneNumberInputProps> = ({ value, onChange, disabled }) => (
  <div className="mb-4">
    <label className="block text-gray-700 text-sm font-bold mb-2">Phone number</label>
    <PhoneInput
      international
      defaultCountry="GH"
      value={value}
      onChange={onChange}
      className="border rounded px-3 py-2 w-full focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
      placeholder="Enter phone number"
      disabled={disabled}
    />
  </div>
);

export default PhoneNumberInput; 