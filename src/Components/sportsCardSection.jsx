import Link from "next/link";

const sports = [
  {
    id: 1,
    name: "Football",
    icon: "⚽",
    bg: "bg-green-50",
    color: "text-green-800",
    border: "border-green-100",
  },
  {
    id: 2,
    name: "Badminton",
    icon: "🏸",
    bg: "bg-yellow-50",
    color: "text-yellow-800",
    border: "border-yellow-100",
  },
  {
    id: 3,
    name: "Tennis",
    icon: "🎾",
    bg: "bg-orange-50",
    color: "text-orange-800",
    border: "border-orange-100",
  },
  {
    id: 4,
    name: "Swimming",
    icon: "🏊",
    bg: "bg-cyan-50",
    color: "text-cyan-800",
    border: "border-cyan-100",
  },
  {
    id: 5,
    name: "Basketball",
    icon: "🏀",
    bg: "bg-red-50",
    color: "text-red-800",
    border: "border-red-100",
  },
  {
    id: 6,
    name: "Cricket",
    icon: "🏏",
    bg: "bg-blue-50",
    color: "text-blue-800",
    border: "border-blue-100",
  },
];

const PopularSports = () => {
  return (
    <section className="container mx-auto px-4 md:px-8 pb-10">
      {/* Section Heading */}
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold text-white md:text-4xl">
          Popular Sports
        </h2>
        <p className="mt-3 text-gray-500">
          Find facilities for every sport you love.
        </p>
      </div>

      {/* Sports Cards */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {sports.map((sport) => (
          <Link
            href={`/facilities?sport=${sport.name}`}
            key={sport.id}
            className={`flex min-h-28 flex-col items-center justify-center gap-3 rounded-2xl border ${sport.border} ${sport.bg} transition-all duration-300 hover:-translate-y-1 hover:shadow-md`}
          >
            <span className="text-3xl">{sport.icon}</span>

            <h3 className={`text-sm font-semibold ${sport.color}`}>
              {sport.name}
            </h3>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default PopularSports;
