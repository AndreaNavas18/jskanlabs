import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="flex flex-col md:flex-row justify-between items-center h-[600px] bg-gradient-to-b from-orange-600 to-white px-10">
      <motion.div
        className="flex flex-col items-start md:items-start"
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <h2 className="text-5xl font-bold text-white">SOFTWARE HECHO A TU MEDIDA</h2>
        <p className="text-2xl text-white mt-4">
          Tú enfócate en lo importante, nosotros nos encargamos del resto.
        </p>
        <div className="flex gap-4 mt-6">
          <button className="bg-orange-600 text-white px-6 py-3 rounded-lg shadow hover:bg-transparent hover:text-orange-600 hover:border-2 hover:border-orange-600 transition">
            Comienza hoy
          </button>
          <button className="bg-white text-orange-600 px-6 py-3 rounded-lg shadow hover:bg-orange-600 hover:text-white transition">
            Nuestros servicios
          </button>
        </div>
      </motion.div>

      <motion.div
        className="mt-10 md:mt-0"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >
        <img
          src="/img/ilustracion1.png"
          alt="Ilustración equipo desarrollo"
          className="w-[500px] max-w-full"
        />
      </motion.div>
    </section>
  );
}
