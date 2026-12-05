import Legal from "@/components/Legal";
export const metadata = { title: "Privacy Policy | ZeOza" };
export default function Page() {
  return <Legal title="Privacy Policy" sections={[
    ["What we collect", "The enquiry form collects your name, business email, phone number, company name, service of interest and message."],
    ["How we use it", "To respond to your enquiry. [Confirm any other purposes.]"],
    ["Sharing and processors", "[List the email delivery, hosting and other providers that process enquiry data.]"],
    ["Retention", "[State how long enquiry data is kept.]"],
    ["Your choices", "You may ask to access, correct or delete your details. [Add grievance contact and applicable law.]"],
  ]} />;
}
