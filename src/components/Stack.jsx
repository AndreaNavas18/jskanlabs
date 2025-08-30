export default function Stack() {
  const logos = [
    "react", "vue", "nextjs", "ionic", "flutter", "javascript",
    "html", "css", "php", "laravel", "postgres", "mysql",
    "github", "gitlab", "linux"
  ];

  return (
    <section className="tecnologias flex flex-col items-center py-20 bg-gray-50">
      <h2 className="text-3xl font-bold">Stack Tecnológico</h2>
      <p className="text-gray-600 mt-2">
        La base de cada solución está en elegir las herramientas correctas.
      </p>
      <div className="overflow-hidden mt-10 w-full">
        <div className="flex animate-scroll gap-12">
          {logos.concat(logos).map((logo, i) => (
            <img
              key={i}
              src={`/img/${logo}.png`}
              alt={logo}
              className="w-20 hover:scale-110 transition"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
