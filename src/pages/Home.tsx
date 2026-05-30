import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";

export const Home = () => {
  const words = [
    "Brenno Henrique Do Nascimento",
    "Front-End Developer",
    "React • Next.js • TypeScript",
  ];

  return (
    <div className="max-w-4xl mx-auto relative">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.15),transparent_70%)]"></div>
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="pt-12"
      >
        <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight font-display leading-tight cursor-default">
          <span className="bg-clip-text text-transparent bg-linear-to-r from-sky-500 to-sky-700">
            <Typewriter
              words={words}
              loop={true}
              cursor
              cursorStyle="|"
              typeSpeed={60}
              deleteSpeed={40}
              delaySpeed={1200}
            />
          </span>
        </h2>

        <p className="mt-4 text-lg text-slate-600 dark:text-slate-300 max-w-xl font-sans cursor-default">
          Desenvolvedor Front-End focado em React, Next.js e TypeScript,
          construindo interfaces modernas, acessíveis e escaláveis com atenção à
          experiência do usuário e boas práticas de desenvolvimento.
        </p>

        <div className="mt-8 flex gap-4">
          <a
            href="/projects"
            className="px-5 py-2.5 rounded-md bg-sky-600 text-white shadow-sm hover:bg-sky-700 transition"
          >
            Ver Projetos
          </a>

          <a
            href="/contact"
            className="px-5 py-2.5 rounded-md border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            Contato
          </a>
        </div>
      </motion.section>
    </div>
  );
};
