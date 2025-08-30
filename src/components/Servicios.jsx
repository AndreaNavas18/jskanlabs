import { motion } from "framer-motion";

const servicios = [
  {
    img: "/img/web.png",
    title: "Desarrollo Web",
    desc: "Creación de sitios web a medida, optimizados para SEO y con diseño responsivo."
  },
  {
    img: "/img/movil.png",
    title: "Aplicaciones Móviles",
    desc: "Apps para iOS y Android con excelente experiencia de usuario."
  },
  {
    img: "/img/consultoria.png",
    title: "Consultoría IT",
    desc: "Asesoramiento en tecnología y transformación digital para empresas."
  }
];

export default function Servicios() {
  return (
    <section id="servicios" className="max-w-6xl mx-auto px-6 py-20">
      <h2 className="text-4xl font-bold text-center mb-6">Nuestros Servicios</h2>
      <p className="text-center text-lg text-gray-600 mb-12">
        Ofrecemos una amplia gama de servicios para satisfacer tus necesidades.
      </p>
      <div className="grid md:grid-cols-3 gap-8">
        {servicios.map((s, i) => (
          <motion.div
            key={i}
            className="bg-white rounded-lg shadow-lg p-6 text-center hover:scale-105 transition"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
          >
            <img src={s.img} alt={s.title} className="w-20 mx-auto mb-4" />
            <h3 className="text-orange-600 text-2xl font-semibold">{s.title}</h3>
            <p className="mt-2 text-gray-700">{s.desc}</p>
            <p className="text-purple-700 mt-4 cursor-pointer hover:underline">Saber más ⇒</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
