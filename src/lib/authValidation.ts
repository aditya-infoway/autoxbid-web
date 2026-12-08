import { z } from "zod";

export const emailSchema = z.string().trim().min(1, "Enter your email address.").pipe(
  z.email("Enter a valid email address, for example name@example.com."),
);

const requiredText = (message: string) => z.string().trim().min(1, message).prefault("");
const matches = (pattern: RegExp, message: string) => z.string().trim().regex(pattern, message).prefault("");
export const verificationCodeSchema = matches(/^[0-9]{6}$/, "Enter the 6-digit verification code.");
const pan = matches(/^[a-z]{5}[0-9]{4}[a-z]$/i, "Enter a valid PAN, for example ABCDE1234F.");
const consent = (message: string) => z.boolean().refine((checked) => checked, message);
const endOfToday = () => new Date().setHours(23, 59, 59, 999);
const minimumAge = 18;

function endOfLatestEligibleBirthDate(today: Date) {
  const year = today.getFullYear() - minimumAge;
  const month = today.getMonth();
  const lastDayOfMonth = new Date(year, month + 1, 0).getDate();
  return new Date(year, month, Math.min(today.getDate(), lastDayOfMonth), 23, 59, 59, 999).getTime();
}

export const birthDateSchema = z.date({ error: "Select your date of birth." })
  .refine((date) => date.getTime() <= endOfToday(), "Date of birth cannot be in the future.")
  .refine((date) => date.getTime() <= endOfLatestEligibleBirthDate(new Date()), "You must be at least 18 years old to register.");

const imageTypes = ["image/jpeg", "image/png"];
const documentTypes = [...imageTypes, "application/pdf"];

export function attachmentSchema(label: string, photo = false) {
  const suffix = photo ? /\.(jpe?g|png)$/i : /\.(jpe?g|png|pdf)$/i;
  const types = photo ? imageTypes : documentTypes;
  return z.file({ error: "Choose " + label + "." }).refine(
    (file) => suffix.test(file.name) && (!file.type || file.type === "application/octet-stream" || types.includes(file.type)),
    photo ? "Choose a JPG or PNG image." : "Choose a PDF, JPG or PNG file.",
  );
}

const bank = z.object({
  accountHolder: requiredText("Enter the account holder’s name."),
  bankName: requiredText("Enter the bank name."),
  accountNumber: matches(/^[0-9]+$/, "Enter your account number using digits only."),
  confirmAccount: matches(/^[0-9]+$/, "Re-enter your account number using digits only."),
  ifsc: matches(/^[a-z]{4}0[a-z0-9]{6}$/i, "Enter a valid IFSC, for example ABCD0123456."),
  bankProof: attachmentSchema("your cancelled cheque or bank proof"),
  terms: consent("Accept the Terms & Conditions to continue."),
  auctionPolicy: consent("Accept the Auction Policy to continue."),
  privacyPolicy: consent("Consent to the Privacy Policy to continue."),
}).superRefine(({ accountNumber, confirmAccount }, context) => {
  if (accountNumber && confirmAccount && accountNumber !== confirmAccount) {
    context.addIssue({ code: "custom", path: ["confirmAccount"], message: "Enter the same account number in both fields." });
  }
});

const kyc = z.object({
  panCard: attachmentSchema("your PAN card"),
  identityProof: attachmentSchema("your identity proof"),
  addressProof: attachmentSchema("your address proof"),
  authorizationLetter: attachmentSchema("your authorization letter").optional(),
});

export const registrationSchemas = {
  mobile: z.object({ mobile: matches(/^[0-9]{10}$/, "Enter a 10-digit mobile number.") }),
  buyer: z.object({ buyerType: z.enum(["dealer", "individual"], { error: "Choose Dealer or Individual." }) }),
  personal: z.object({
    fullName: requiredText("Enter your full name."),
    birthDate: birthDateSchema,
    email: emailSchema.prefault(""),
    pan,
    profilePhoto: attachmentSchema("your profile photo", true),
  }),
  business: z.object({
    businessName: requiredText("Enter your business or firm name."),
    businessType: requiredText("Select your business type."),
    authorizedPerson: requiredText("Enter the owner or authorized person’s name."),
    businessPan: pan,
    gst: z.string().trim().refine((value) => !value || /^[a-z0-9]{15}$/i.test(value), "Enter a 15-character GST number.").optional(),
  }),
  address: z.object({
    addressType: requiredText("Select Current or Permanent."),
    address: requiredText("Enter your street address."),
    country: requiredText("Enter your country."),
    state: requiredText("Enter your state."),
    district: requiredText("Enter your district."),
    city: requiredText("Enter your city."),
    pincode: requiredText("Enter your pincode."),
  }).superRefine(({ country, pincode }, context) => {
    if (country.toLowerCase() === "india" && pincode && !/^[0-9]{6}$/.test(pincode)) {
      context.addIssue({ code: "custom", path: ["pincode"], message: "Enter a 6-digit pincode." });
    }
  }),
  kyc,
  bank,
};

export const dealerKycSchema = kyc.extend({ businessProof: attachmentSchema("your business proof") });
