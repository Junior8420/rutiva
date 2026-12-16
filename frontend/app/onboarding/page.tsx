import { OnboardingFlow } from "@/components/modules/OnboardingFlow";

// El layout lee la sesion (visitante vs app), asi que esta pagina es dinamica.
export const instant = false;


export default function OnboardingPage() {
  return <OnboardingFlow />;
}