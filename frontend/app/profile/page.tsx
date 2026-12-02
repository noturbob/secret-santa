import { NavBar } from "@/components/nav-bar";
import { ProfileWizard } from "@/components/profile-wizard";

export default function ProfilePage() {
  return (
    <>
      <NavBar />
      <main className="relative z-10 mx-auto w-full max-w-2xl px-4 py-8">
        <ProfileWizard />
      </main>
    </>
  );
}