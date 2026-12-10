import Link from "next/link";

const services = [
  {
    title: "Freight Forwarding",
    href: "/services/freight-forwarding-company",
  },
  {
    title: "Third Party Logistics",
    href: "/services/third-party-logistics-company",
  },
  {
    title: "Project Logistics Management",
    href: "/services/project-logistics-management-company",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white px-6 py-24 text-black">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-10 text-4xl font-bold">
          Our Services
        </h1>

        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="rounded-xl border p-6 transition hover:border-[#17B1E7]"
            >
              <h2 className="text-xl font-semibold">
                {service.title}
              </h2>
              <span className="mt-4 inline-block text-[#17B1E7]">
                Explore Service →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}