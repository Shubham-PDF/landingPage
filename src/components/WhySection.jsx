// components/WhySection.jsx
import WhySectionCard from "./WhySectionCard";

export default function WhySection() {
  const reasons = [
    {
      type: "beginners",
      text: "Beginners in the US who want to start a real business",
    },
    {
      type: "freelancers",
      text: "Freelancers wanting to tap into the high-paying real estate niche",
    },
    {
      type: "creators",
      text: "Creators who want to add AI staging & marketing skills",
    },
    {
      type: "anyone",
      text: "Anyone who wants to build a stable, full-time income with minimal overhead",
    },
  ];

  return (
    <section className="w-full py-24 bg-gradient-to-b from-[#0A0047] via-[#0a0047] to-[#05001a] text-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
          WHY YOU NEED THIS{" "}
          <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
            COURSE
          </span>
        </h2>

        {/* Subheading */}
        <p className="text-gray-300 max-w-2xl mx-auto mb-16">
          This is your key to achieving ALL your goals. Struggle with planning,
          organising, or staying consistent? This system solves it all.
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {reasons.map((reason, idx) => (
            <WhySectionCard key={idx} {...reason} />
          ))}
        </div>
      </div>
    </section>
  );
}
