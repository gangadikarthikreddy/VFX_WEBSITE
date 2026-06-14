export default function Stats() {
  const stats = [
    ["150+", "Projects Completed"],
    ["50+", "Happy Clients"],
    ["15", "Awards Won"],
    ["10+", "Years Experience"],
  ];

  return (
    <div
      className="
      mt-16
      grid
      grid-cols-2
      md:grid-cols-4
      gap-8
      text-white
      "
    >
      {stats.map(([value, label]) => (
        <div key={label}>
          <h3 className="text-4xl font-bold">
            {value}
          </h3>

          <p className="text-gray-400 text-sm">
            {label}
          </p>
        </div>
      ))}
    </div>
  );
}