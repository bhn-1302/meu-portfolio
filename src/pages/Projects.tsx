import { motion } from "framer-motion";
import { projects } from "../data/projectsData";

export const Projects = () => {
  return (
    <section className="max-w-5xl mx-auto pt-16 cursor-default">
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-display font-bold tracking-tight mb-10"
      >
        Projetos
      </motion.h1>

      {/* Grid de cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {projects.map((project) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative p-5 rounded-xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/20 shadow-lg shadow-sky-500/5 hover:shadow-sky-500/20 hover:-translate-y-1 transition-all duration-300 before:content-[''] before:absolute before:-inset-1 before:bg-linear-to-r before:from-sky-500/15 before:to-sky-400/10 before:blur-xl before:-z-10"
          >
            {/* Imagem */}
            <div className="relative h-48 w-full overflow-hidden rounded-t-xl">
              <img
                src={project.image}
                alt={project.title}
                className="h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/40 via-black/10 to-transparent" />
            </div>

            {/* Conteúdo */}
            <div className="p-5 space-y-3">
              <h2 className="text-xl font-display font-semibold mb-1">
                {project.title}
              </h2>

              <p className="text-slate-700 dark:text-slate-300 font-sans text-[15px] leading-relaxed">
                {project.description}
              </p>

              {/* Lista de tecnologias */}
              <div className="flex flex-wrap gap-2 pt-2">
                {project.techs.map((tech, index) => (
                  <span
                    key={index}
                    className="text-xs px-2 py-1 rounded-md bg-sky-100 dark:bg-sky-900 text-sky-700 dark:text-sky-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-4 pt-4">
                <a
                  href={project.link}
                  target="_blank"
                  className="text-sm font-medium text-sky-600 dark:text-sky-400 hover:underline"
                >
                  Live →
                </a>

                <a
                  href={project.repo}
                  target="_blank"
                  className="text-sm font-medium text-slate-700 dark:text-slate-300 hover:underline"
                >
                  Código →
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
