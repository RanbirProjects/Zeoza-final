import Legal from "@/components/Legal";
export const metadata = { title: "Terms and Conditions | ZeOza" };
export default function Page() {
  return <Legal title="Terms and Conditions" sections={[
    ["Use of this website", "This website provides general information about ZeOza and its services."],
    ["No offer or guarantee", "Content is not a binding offer. Dashboard figures are illustrative and do not promise any outcome."],
    ["Services", "Any engagement is governed by a separate written agreement."],
    ["Intellectual property", "[Confirm ownership of the ZeOza name, logo and site content.]"],
    ["Governing law", "[Specify governing law and jurisdiction, and the registered legal entity name.]"],
  ]} />;
}
