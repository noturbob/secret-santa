import { PageShell } from "@/components/page-shell";
import { ProfileWizard } from "@/components/profile-wizard";

export default function ProfilePage() {
  return (
    <PageShell>
      <div className="mx-auto w-full max-w-2xl px-4 pt-4 pb-16">
        <h1 className="display display-md mb-8">Your profile</h1>
        <ProfileWizard />
      </div>
    </PageShell>
  );
}