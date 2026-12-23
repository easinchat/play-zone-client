import Link from "next/link";

const sports = [
  {
    id: 1,
    name: "Football",
    icon: "⚽",
    description: "Find your perfect football turf",
    bg: "from-green-100 to-emerald-50",
    accent: "text-green-700",
  },
  {
    id: 2,
    name: "Badminton",
    icon: "🏸",
    description: "Book your badminton court",
    bg: "from-yellow-100 to-amber-50",
    accent: "text-amber-700",
  },
  {
    id: 3,
    name: "Tennis",
    icon: "🎾",
    description: "Enjoy the perfect tennis match",
    bg: "from-orange-100 to-orange-50",
    accent: "text-orange-700",
  },
  {
    id: 4,
    name: "Swimming",
    icon: "🏊",
    description: "Discover swimming pools",
    bg: "from-cyan-100 to-sky-50",
    accent: "text-cyan-700",
  },
  {
    id: 5,
    name: "Basketball",
    icon: "🏀",
    description: "Find your basketball court",
    bg: "from-red-100 to-rose-50",
    accent: "text-red-700",
  },
  {
    id: 6,
    name: "Cricket",
    icon: "🏏",
    description: "Book a cricket ground",
    bg: "from-blue-100 to-indigo-50",
    accent: "text-blue-700",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="container mx-auto px-4 md:px-8 py-14">
      {/* Heading */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-9 gap-3">
        <div>
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">
            Explore Categories
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-base-content">
            Find Your Favorite Sport
          </h2>
          <p className="mt-3 text-base-content/60">
            Choose your sport and discover the best facilities.
          </p>
        </div>

        <Link
          href="/all-facilities"
          className="text-primary font-semibold text-sm hover:underline"
        >
          View All Facilities →
        </Link>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {sports.map((sport) => (
          <Link
            key={sport.id}
            href={`/all-facilities`}
            className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${sport.bg} border border-white p-6 min-h-40 flex items-center justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}
          >
            <div className="relative z-10">
              <h3 className={`text-xl font-bold ${sport.accent}`}>
                {sport.name}
              </h3>

              <p className="text-sm text-gray-600 mt-2">{sport.description}</p>

              <span
                className={`inline-flex items-center gap-2 mt-5 text-sm font-semibold ${sport.accent}`}
              >
                Explore Now{" "}
                <span className="transition-transform group-hover:translate-x-2">
                  →
                </span>
              </span>
            </div>

            <div className="text-6xl opacity-80 transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-12">
              {sport.icon}
            </div>

            {/* Decorative Circle */}
            <div className="absolute -right-10 -bottom-14 w-36 h-36 rounded-full bg-white/30" />
          </Link>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;
