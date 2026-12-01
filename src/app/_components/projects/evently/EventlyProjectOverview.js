import {
  Check,
  ArrowRight,
  Shield,
  User,
  Server,
  KeyRound,
  Users,
  Crown,
} from "lucide-react";

import {
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiJsonwebtokens,
  SiGoogle,
} from "react-icons/si";

const authenticationFeatures = [
  "User registration and account creation",
  "Email and password authentication",
  "Password hashing with bcrypt",
  "JWT generation and verification",
  "Google sign-in with OAuth",
];

const userFeatures = [
  "Guest and organizer roles",
  "Role-based authorization",
  "Protected routes with middleware",
  "Current user profile retrieval",
];

const technologies = [
  {
    name: "Node.js",
    icon: SiNodedotjs,
    color: "#68A063",
  },
  {
    name: "Express.js",
    icon: SiExpress,
    color: "#F8F1E8",
  },
  {
    name: "MongoDB",
    icon: SiMongodb,
    color: "#47A248",
  },
  {
    name: "JWT",
    icon: SiJsonwebtokens,
    color: "#E9A05B",
  },
  {
    name: "Google Auth",
    icon: SiGoogle,
    color: "#4285F4",
  },
];

function SectionHeading({ children }) {
  return (
    <div className="mb-3 flex items-center gap-3">
      <span className="h-[3px] w-6 shrink-0 bg-[#F15C24]" />

      <h2 className="font-display text-[1.65rem] leading-none tracking-[-0.035em] text-[#F8F1E8] sm:text-[2rem]">
        {children}
      </h2>
    </div>
  );
}

function FeatureList({ items }) {
  return (
    <ul className="mt-5 space-y-2">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-center gap-3 text-xs leading-relaxed text-[#F8F1E8]/85 sm:text-sm"
        >
          <span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#F15C24] text-[#160F0A]">
            <Check size={12} strokeWidth={3} />
          </span>

          {item}
        </li>
      ))}
    </ul>
  );
}

function FlowStep({ icon: Icon, title, description }) {
  return (
    <div className="flex min-h-[130px] flex-col items-center justify-center rounded-xl border border-[#F8F1E8]/10 bg-white/[0.035] px-4 py-5 text-center">
      <Icon size={26} strokeWidth={1.5} className="mb-4 text-[#F15C24]" />

      <p className="text-xs font-semibold text-[#F8F1E8] sm:text-sm">{title}</p>

      <p className="mt-2 text-[0.65rem] leading-relaxed text-[#F8F1E8]/55">
        {description}
      </p>
    </div>
  );
}

function AuthenticationVisual() {
  const steps = [
    {
      title: "User",
      description: "Register or log in",
      icon: User,
    },
    {
      title: "Express API",
      description: "Process credentials",
      icon: Server,
    },
    {
      title: "JWT",
      description: "Generate access token",
      icon: KeyRound,
    },
    {
      title: "Protected routes",
      description: "Verify identity",
      icon: Shield,
    },
  ];

  return (
    <div className="rounded-xl border border-[#F8F1E8]/10 bg-white/[0.025] p-5 sm:p-7">
      <div className="mb-7 flex items-center justify-between">
        <h3 className="font-display text-lg text-[#F8F1E8]">
          Authentication flow
        </h3>

        <span className="rounded-full border border-[#F15C24]/30 px-3 py-1 text-[0.6rem] uppercase tracking-wider text-[#F15C24]">
          Backend
        </span>
      </div>

      <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
        {steps.map((step, index) => (
          <div key={step.title} className="contents">
            <FlowStep {...step} />

            {index !== steps.length - 1 && (
              <ArrowRight
                size={17}
                className="hidden text-[#F15C24] lg:block"
              />
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 border-t border-[#F8F1E8]/10 pt-5">
        <p className="text-xs leading-relaxed text-[#F8F1E8]/65">
          Subsequent requests include a Bearer token. Authentication middleware
          verifies the token, retrieves the user and attaches the authenticated
          identity to the request.
        </p>
      </div>
    </div>
  );
}

function RoleCard({ title, icon: Icon, features }) {
  return (
    <div className="rounded-xl border border-[#F8F1E8]/10 bg-white/[0.025] p-5 transition-colors duration-300 hover:border-[#F15C24]/30">
      <div className="mb-5 flex items-center gap-3">
        <Icon size={22} className="text-[#F15C24]" />

        <h3 className="text-sm font-semibold text-[#F8F1E8]">{title}</h3>
      </div>

      <ul className="space-y-3">
        {features.map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-2 text-xs leading-relaxed text-[#F8F1E8]/75"
          >
            <Check size={14} className="mt-0.5 shrink-0 text-[#F15C24]" />
            {feature}
          </li>
        ))}
      </ul>
    </div>
  );
}

function TechnologyGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {technologies.map((tech) => {
        const Icon = tech.icon;

        return (
          <div
            key={tech.name}
            className="flex items-center gap-3 rounded-lg border border-white/[0.08] bg-white/[0.025] px-4 py-4 transition-all duration-300 hover:border-[#F15C24]/30 hover:bg-white/[0.045]"
          >
            <Icon size={23} color={tech.color} className="shrink-0" />

            <span className="text-sm font-medium text-[#E9DED3]">
              {tech.name}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default function EventlyProjectOverview() {
  return (
    <section className="relative px-6 sm:px-10 lg:px-[7%]">
      <div className="mx-auto max-w-[1440px]">
        {/* Opportunity and solution */}
        <div className="grid items-center gap-7 border-b border-[#F8F1E8]/15 py-6 md:grid-cols-[1fr_0.8fr_1fr] md:gap-7">
          <div>
            <SectionHeading>The challenge</SectionHeading>

            <p className="text-xs leading-[1.7] text-[#F8F1E8]/85 sm:text-sm">
              Evently needed a reliable way to identify users and manage
              different levels of access. Guests and organizers interact with
              different parts of the platform, making authentication and role
              management important foundations of the backend.
            </p>
          </div>

          <div className="flex aspect-[1.65/1] items-center justify-center rounded-xl border border-[#F8F1E8]/10 bg-white/[0.025]">
            <div className="flex items-center gap-5">
              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-[#F15C24]/10">
                <Users size={30} className="text-[#F15C24]" />
              </div>

              <ArrowRight className="text-[#F15C24]" />

              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-[#F15C24]/10">
                <Shield size={30} className="text-[#F15C24]" />
              </div>
            </div>
          </div>

          <div>
            <SectionHeading>The approach</SectionHeading>

            <p className="text-xs leading-[1.7] text-[#F8F1E8]/85 sm:text-sm">
              I worked on the authentication and user-management layer,
              implementing credential-based login, Google sign-in, password
              hashing, JWT authentication and middleware for protected routes.
            </p>
          </div>
        </div>

        <div className="grid items-center gap-7 border-b border-[#F8F1E8]/15 py-6 lg:grid-cols-[0.48fr_1.52fr] lg:gap-10">
          <div>
            <SectionHeading>Authentication</SectionHeading>

            <p className="text-xs leading-[1.7] text-[#F8F1E8]/80 sm:text-sm">
              A flexible authentication system supporting both traditional
              credentials and Google sign-in.
            </p>

            <FeatureList items={authenticationFeatures} />
          </div>

          <AuthenticationVisual />
        </div>

        <div className="grid items-center gap-7 border-b border-[#F8F1E8]/15 py-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div className="grid gap-4 sm:grid-cols-2">
            <RoleCard
              title="Guest"
              icon={User}
              features={[
                "Access guest features",
                "Discover and register for events",
                "Manage personal profile",
              ]}
            />

            <RoleCard
              title="Organizer"
              icon={Crown}
              features={[
                "Access organizer features",
                "Create and manage events",
                "Manage event listings",
              ]}
            />
          </div>

          <div>
            <SectionHeading>User management</SectionHeading>

            <p className="text-xs leading-[1.7] text-[#F8F1E8]/80 sm:text-sm">
              User roles provide the foundation for differentiating permissions
              across the platform. Authentication middleware verifies the user's
              identity, while role middleware checks whether an authenticated
              user has the required permissions.
            </p>

            <FeatureList items={userFeatures} />
          </div>
        </div>

        <div className="grid items-center gap-7 border-b border-[#F8F1E8]/15 py-6 lg:grid-cols-[0.48fr_1.52fr] lg:gap-10">
          <div>
            <SectionHeading>Implementation</SectionHeading>

            <p className="text-xs leading-[1.7] text-[#F8F1E8]/80 sm:text-sm">
              The authentication and user-management functionality was organized
              into separate backend responsibilities.
            </p>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-7">
            <div className="space-y-4 font-mono text-xs sm:text-sm">
              {[
                ["controllers/", "Registration, login and profile logic"],
                ["middleware/", "JWT authentication and authorization"],
                ["routes/", "Authentication and user endpoints"],
                ["models/", "User schema and database structure"],
                ["services/", "Google token verification and email service"],
              ].map(([folder, description]) => (
                <div
                  key={folder}
                  className="grid gap-2 border-b border-white/[0.07] pb-3 last:border-0 last:pb-0 sm:grid-cols-[150px_1fr]"
                >
                  <span className="text-[#F15C24]">{folder}</span>

                  <span className="font-sans leading-relaxed text-[#F8F1E8]/75">
                    {description}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-8 py-7 md:grid-cols-[1fr_1fr] md:gap-10">
          <div>
            <SectionHeading>Tech stack</SectionHeading>

            <TechnologyGrid />
          </div>

          <div className="border-t border-[#F8F1E8]/15 pt-7 md:border-l md:border-t-0 md:pl-10 md:pt-0">
            <SectionHeading>The contribution</SectionHeading>

            <p className="mt-4 max-w-[510px] text-xs leading-[1.8] text-[#F8F1E8]/80 sm:text-sm">
              Contributing to Evently strengthened my experience with backend
              authentication, identity management, password security and
              authorization. It also gave me practical experience implementing
              these concepts within a collaborative software project.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
