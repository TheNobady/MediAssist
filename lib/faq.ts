export interface FaqEntry {
  q: string;
  a: string;
}

export const FAQ: FaqEntry[] = [
  {
    q: "What services does MediAssist provide?",
    a: "MediAssist offers free health education sessions, patient navigation support, appointment scheduling assistance, mental wellness check-ins, and connections to community health resources. We do not provide direct medical treatment or prescriptions.",
  },
  {
    q: "How can I volunteer with MediAssist?",
    a: "You can volunteer by completing the registration form on our website and selecting the 'Volunteer' role. Volunteers typically help with patient check-ins, community outreach, translation services, or administrative support. Our team will reach out within 3–5 business days after you register.",
  },
  {
    q: "How do I register for patient support services?",
    a: "Fill in the registration form on our website, choose 'Patient Support' as your role, and describe your needs in the message field. A care coordinator will contact you within 48 hours to discuss how we can help.",
  },
  {
    q: "How do I book an appointment or consultation?",
    a: "After registering, our team will send you a scheduling link. You can also email appointments@mediassist.org or call our toll-free line at 1800-102-6334 (Mon–Fri, 9 AM–5 PM IST) to book directly.",
  },
  {
    q: "Is there a crisis or emergency helpline?",
    a: "For mental health support, call Tele-MANAS at 14416 (toll-free, 24/7) or KIRAN at 1800-599-0019. MediAssist is not an emergency service. If you are in immediate danger, call 112 (national emergency number) or 108 for an ambulance immediately.",
  },
  {
    q: "Is my personal information kept confidential?",
    a: "Yes. All information you share with MediAssist is kept strictly confidential and is used only to coordinate your care or volunteer placement. We do not sell or share your data with third parties. Our practices follow applicable data-protection regulations.",
  },
  {
    q: "What are MediAssist's operating hours?",
    a: "Our office is open Monday through Friday, 9 AM–5 PM IST. The online registration form is available 24/7. For non-urgent inquiries outside office hours, email us at help@mediassist.org and we will respond on the next business day.",
  },
  {
    q: "How can I donate or support MediAssist financially?",
    a: "Donations can be made through our website's Donate page or by mailing a cheque to MediAssist NGO, 12 Seva Marg, New Delhi 110001. We are a registered nonprofit; donations are eligible for tax deduction under Section 80G.",
  },
  {
    q: "What languages does MediAssist support?",
    a: "Our core team offers services in Hindi and English. Volunteer translators help us serve patients who speak Bengali, Tamil, Telugu, Marathi, and several other languages. Please mention your preferred language when you register.",
  },
  {
    q: "How long does it take to hear back after registering?",
    a: "For patient-support registrations we aim to respond within 48 hours. For volunteer applications the response time is 3–5 business days. If you haven't heard from us after that window, please email help@mediassist.org with your registered name.",
  },
];

export function buildFaqBlock(): string {
  return FAQ.map((entry, i) => `${i + 1}. Q: ${entry.q}\n   A: ${entry.a}`).join(
    "\n\n"
  );
}
