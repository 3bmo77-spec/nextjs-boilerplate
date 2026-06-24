import { PageHeader } from "@/components/PageHeader";
import { OrganizationCard } from "@/components/OrganizationCard";
import { organizations } from "@/data/organizations";

export default function OrganizationsPage() {
  return (
    <div>
      <PageHeader
        title="الجهات"
        subtitle={`${organizations.length} جهة موثّقة توفّر فرصًا للطلاب وحديثي التخرج`}
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {organizations.map((org) => (
          <OrganizationCard key={org.id} org={org} />
        ))}
      </div>
    </div>
  );
}
