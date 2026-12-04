export interface Inquiry {
  name: string;
  clinic: string;
  phone: string;
  email: string;
  type: string;
  message: string;
}
export function validateInquiry(data: Inquiry) {
  const errors: Partial<Record<keyof Inquiry, string>> = {};
  if (!data.name.trim()) errors.name = "Please enter your name.";
  if (!data.clinic.trim()) errors.clinic = "Please enter your clinic or lab name.";
  if (data.phone.replace(/\D/g, "").length < 10)
    errors.phone = "Enter a valid phone number (at least 10 digits).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = "Please enter a valid email address.";
  if (!["Tool Supply", "Lab Case", "Pickup Request"].includes(data.type))
    errors.type = "Please select an inquiry type.";
  if (!data.message.trim()) errors.message = "Please tell us what you need.";
  return errors;
}
