
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Ship,
  Warehouse,
  Boxes,
  Container,
  Armchair,
  CheckCircle2,
  MoveUpRight,
  PackageCheck,
  Truck,
  Globe2,
} from "lucide-react";

const services = [
  {
    number: "01",
    category: "FREIGHT & TRANSPORT",
    title: "Freight Forwarding",
    description:
      "Move your goods with confidence through coordinated domestic and international freight solutions. We help connect your business with the transport options it needs.",
    image:
      "https://patexpress.com.au/wp-content/uploads/2026/01/Rectangle-88-4.webp",
    icon: Ship,
    href: "/services/freight-forwarding-company",
    features: ["Sea freight", "Air freight", "Road freight"],
  },
  {
    number: "02",
    category: "WAREHOUSING & DISTRIBUTION",
    title: "Third-Party Logistics",
    description:
      "Bring warehousing, inventory management, order fulfilment and distribution together with flexible 3PL support built around your business.",
    image:
      "https://patexpress.com.au/wp-content/uploads/2026/01/Rectangle-16-2.webp",
    icon: Warehouse,
    href: "/services/third-party-logistics-company",
    features: ["Warehouse storage", "Inventory management", "Distribution"],
  },
  {
    number: "03",
    category: "SPECIALISED LOGISTICS",
    title: "Project Logistics",
    description:
      "Keep complex projects moving with organised transport, storage, resource planning and delivery coordination tailored to your project requirements.",
    image:
      "https://patexpress.com.au/wp-content/uploads/2026/01/Rectangle-92-3.webp",
    icon: Boxes,
    href: "/services/project-logistics-management-company",
    features: ["Project planning", "Transport coordination", "Delivery scheduling"],
  },
  {
    number: "04",
    category: "CARGO HANDLING",
    title: "Container Unpacking",
    description:
      "Simplify incoming cargo operations with container unloading, sorting, handling and storage support to help goods move efficiently through your supply chain.",
    image:
      "https://patexpress.com.au/wp-content/uploads/2026/01/Rectangle-90-2.webp",
    icon: Container,
    href: "/services/container-unpacking-company",
    features: ["Container unloading", "Cargo sorting", "Storage support"],
  },
  {
    number: "05",
    category: "WORKPLACE SOLUTIONS",
    title: "Commercial Furniture Installation",
    description:
      "From furniture delivery coordination to workstation assembly, we help businesses create organised and functional commercial workspaces.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
    icon: Armchair,
    href: "/services/commercial-furniture-installations-company",
    features: ["Office furniture", "Workstation installation", "Workspace setup"],
  },
];

const benefits = [
  {
    icon: Globe2,
    title: "Connected Logistics",
    description:
      "Freight, warehousing and specialised services working together to support your operations.",
  },
  {
    icon: PackageCheck,
    title: "Flexible Solutions",
    description:
      "Practical logistics support shaped around your products, business and delivery requirements.",
  },
  {
    icon: Truck,
    title: "Coordinated Delivery",
    description:
      "A connected approach to moving, handling and distributing goods across your supply chain.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

export default function ServicesPage() {
  return (
    <main className="overflow-hidden bg-white text-[#080D14]">

      {/* HERO */}
      <section className="relative flex min-h-[620px] items-center overflow-hidden bg-[#080D14] px-5 pb-20 pt-32 text-white md:min-h-[700px]">

        <div className="absolute inset-0">
          <img
            src="https://patexpress.com.au/wp-content/uploads/2026/01/Rectangle-36-8.webp"
            alt="PAT Express freight and logistics operations"
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080D14] via-[#080D14]/90 to-[#080D14]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080D14] via-transparent to-transparent" />
        </div>

        <div className="pointer-events-none absolute -right-40 top-10 h-[450px] w-[450px] rounded-full bg-[#17B1E7]/15 blur-[120px]" />

        <div className="relative mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-7 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#17B1E7]" />
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#17B1E7]">
                What We Do
              </span>
            </div>

            <h1 className="max-w-4xl text-5xl font-bold leading-[1.08] tracking-tight md:text-7xl">
              Logistics Solutions.
              <br />
              <span className="text-[#17B1E7]">
                Connected for You.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-gray-300 md:text-lg">
              From freight forwarding and warehousing to specialised
              project logistics, PAT Express brings together the services
              that help keep your business moving.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-[#FFD600] px-7 py-4 text-sm font-bold text-black transition hover:bg-[#17B1E7]"
              >
                Discuss Your Requirements
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>

              
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block"
          >
            <div className="ml-auto max-w-[340px] border-l border-white/20 pl-7">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFD600]">
                PAT Express
              </span>

              <p className="mt-4 text-2xl font-semibold leading-relaxed">
                One logistics partner.
                <br />
                Multiple ways to
                <span className="text-[#17B1E7]"> move forward.</span>
              </p>

              <div className="mt-7 flex items-center gap-3 text-sm text-gray-400">
                <span className="h-2 w-2 rounded-full bg-[#17B1E7]" />
                Brisbane & Sydney
              </div>
            </div>
          </motion.div>

        </div>

        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#17B1E7] via-[#FFD600] to-transparent" />
      </section>

      {/* INTRO */}
      <section className="px-5 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-end">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#17B1E7]">
              Our Capabilities
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight md:text-5xl">
              More Than Individual Services.
              <span className="text-[#17B1E7]"> A Connected Approach.</span>
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-base leading-8 text-gray-500">
              Every business has different logistics requirements.
              That's why PAT Express offers a range of services that
              can support different stages of your supply chain.
              Whether you need freight coordination, warehouse support
              or specialised project services, explore how we can help.
            </p>

            <div className="mt-6 flex items-center gap-3 text-sm font-semibold text-[#080D14]">
              <span className="h-8 w-8 rounded-full bg-[#FFD600] p-2">
                <CheckCircle2 size={16} />
              </span>
              Practical solutions built around your operations.
            </div>
          </motion.div>

        </div>
      </section>

      {/* SERVICES */}
      <section
        id="our-services"
        className="bg-[#F4F6F8] px-5 py-20 md:py-28"
      >
        <div className="mx-auto max-w-7xl">

          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#17B1E7]">
                Our Services
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight md:text-5xl">
                Everything Your Logistics
                <br />
                <span className="text-[#17B1E7]">Operation Needs.</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-gray-500 md:text-base">
              Explore our core logistics capabilities and find the right
              support for your business requirements.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">

            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.div
                  key={service.number}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.55,
                    delay: (index % 3) * 0.1,
                  }}
                  className={`group col-span-1 ${
                    index === 0 || index === 1 || index === 2
                      ? "lg:col-span-2"
                      : "lg:col-span-3"
                  }`}
                >
                  <Link
                    href={service.href}
                    className="flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white transition-all duration-500 hover:-translate-y-2 hover:border-[#17B1E7]/40 hover:shadow-[0_25px_60px_rgba(8,13,20,0.09)]"
                  >

                    {/* Image */}
                    <div className="relative h-[245px] overflow-hidden md:h-[280px]">
                      <img
                        src={service.image}
                        alt={service.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

                      <span className="absolute left-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-black/20 text-sm font-bold text-white backdrop-blur-md">
                        {service.number}
                      </span>

                      <div className="absolute bottom-6 left-6 flex items-center gap-3 text-white">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFD600] text-black">
                          <Icon size={19} />
                        </span>

                        <span className="text-[10px] font-bold uppercase tracking-[0.16em]">
                          {service.category}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex flex-1 flex-col p-7 md:p-8">

                      <div className="flex items-start justify-between gap-4">
                        <h3 className="max-w-[290px] text-2xl font-bold leading-tight text-[#080D14] transition-colors group-hover:text-[#17B1E7]">
                          {service.title}
                        </h3>

                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gray-200 transition-all duration-300 group-hover:border-[#17B1E7] group-hover:bg-[#17B1E7] group-hover:text-white">
                          <MoveUpRight size={19} />
                        </span>
                      </div>

                      <p className="mt-4 flex-1 text-sm leading-7 text-gray-500">
                        {service.description}
                      </p>

                      <div className="mt-7 flex flex-wrap gap-2">
                        {service.features.map((feature) => (
                          <span
                            key={feature}
                            className="rounded-full bg-[#F2F5F7] px-3 py-2 text-[11px] font-semibold text-gray-600"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>

                      <div className="mt-7 flex items-center justify-between border-t border-gray-100 pt-5">
                        <span className="text-sm font-bold text-[#080D14]">
                          Explore Service
                        </span>

                        <ArrowRight
                          size={18}
                          className="text-[#17B1E7] transition-transform group-hover:translate-x-2"
                        />
                      </div>

                    </div>
                  </Link>
                </motion.div>
              );
            })}

          </div>
        </div>
      </section>

      {/* CONNECTED LOGISTICS */}
      <section className="bg-white px-5 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#17B1E7]">
              The PAT Express Approach
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight md:text-5xl">
              One Partner.
              <br />
              <span className="text-[#17B1E7]">
                Connected Logistics.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-gray-500">
              Logistics is more than moving products. It involves
              coordination, planning and keeping every part of your
              operation connected. PAT Express brings together practical
              services to help simplify your logistics requirements.
            </p>

            <Link
              href="/contact"
              className="group mt-8 inline-flex items-center gap-3 rounded-full bg-[#080D14] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#17B1E7]"
            >
              Talk to Our Team
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>

          <div className="grid gap-4">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, x: 25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="group flex gap-5 rounded-2xl border border-gray-200 p-6 transition-all hover:border-[#17B1E7]/40 hover:bg-[#F8FAFB] md:p-7"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#17B1E7]/10 text-[#17B1E7] transition-colors group-hover:bg-[#17B1E7] group-hover:text-white">
                    <Icon size={25} />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-[#080D14]">
                      {benefit.title}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-gray-500">
                      {benefit.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>



    </main>
  );
}
