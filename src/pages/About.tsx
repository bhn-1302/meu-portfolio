import { motion } from "framer-motion";
import { Sparkles, Languages, CheckCircle } from "lucide-react";

export const About = () => {
  return (
    <section className="max-w-4xl mx-auto pt-12">
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-display font-bold tracking-tight mb-10 cursor-default"
      >
        Sobre mim
      </motion.h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 cursor-default">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2 space-y-6"
        >
          <p className="text-[17px] text-slate-700 dark:text-slate-300 font-sans leading-relaxed tracking-wide">
            Sou Desenvolvedor Front-End com foco em React, Next.js, TypeScript e
            Tailwind CSS. Tenho experiência na construção de aplicações modernas
            utilizando React Hook Form, Zod, Supabase, consumo de APIs REST,
            gerenciamento de estado com Zustand e deploy em plataformas como
            Vercel e Netlify. Também possuo conhecimentos em Node.js, Express e
            bancos de dados SQL, permitindo compreender o fluxo completo de
            desenvolvimento de aplicações web.
          </p>

          <p className="text-[17px] text-slate-700 dark:text-slate-300 font-sans leading-relaxed tracking-wide">
            Minha trajetória sempre esteve voltada para o desenvolvimento de
            interfaces e experiência do usuário. Além da formação técnica em
            desenvolvimento web, sou formado em Marketing Digital pelo Centro
            Universitário UniFavip Wyden, o que fortaleceu minha visão sobre
            comportamento do usuário, comunicação e criação de produtos digitais
            orientados a resultados.
          </p>

          <p className="text-[17px] text-slate-700 dark:text-slate-300 font-sans leading-relaxed tracking-wide">
            Nos últimos projetos trabalhei com aplicações utilizando TypeScript,
            Next.js, Supabase, testes automatizados, Storybook, validações com
            Zod e formulários com React Hook Form. Também venho explorando o uso
            de Inteligência Artificial como apoio ao desenvolvimento,
            produtividade e criação de soluções digitais.
          </p>

          <p className="text-[17px] text-slate-700 dark:text-slate-300 font-sans leading-relaxed tracking-wide">
            Sou uma pessoa organizada, proativa e comprometida com evolução
            contínua. Busco oportunidades onde eu possa contribuir com projetos
            reais, aprender com profissionais experientes e crescer como
            desenvolvedor, entregando soluções modernas, acessíveis e de
            qualidade.
          </p>
        </motion.div>

        <div className="space-y-6">
          {/* CARD — SKILLS TÉCNICAS */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative bg-white dark:bg-slate-800 shadow-sm shadow-sky-500/10
                       border border-slate-200 dark:border-slate-700 rounded-xl p-6
                       before:content-[''] before:absolute before:-inset-1
                       before:bg-linear-to-r before:from-sky-500/20 before:to-sky-400/10
                       before:blur-lg before:-z-10"
          >
            <h2
              className="text-xl font-display font-semibold mb-4 flex items-center gap-2 
                           after:block after:w-10 after:h-0.5 after:bg-sky-500 after:ml-2"
            >
              <CheckCircle className="w-5 h-5 text-sky-500" />
              Skills Técnicas
            </h2>

            <ul className="space-y-3 text-slate-700 dark:text-slate-300 font-sans">
              <li>
                <span className="font-semibold text-sky-600 dark:text-sky-400">
                  Front-End:
                </span>{" "}
                HTML5, CSS3, JavaScript (ES6+), TypeScript, React, Next.js,
                Tailwind CSS, Context API, Zustand
              </li>

              <li>
                <span className="font-semibold text-sky-600 dark:text-sky-400">
                  Back-End:
                </span>{" "}
                Node.js, Express.js, APIs REST, SQL, PostgreSQL, Supabase
              </li>

              <li>
                <span className="font-semibold text-sky-600 dark:text-sky-400">
                  Ferramentas:
                </span>{" "}
                Git, GitHub, Figma, VS Code, Vercel, Netlify
              </li>

              <li>
                <span className="font-semibold text-sky-600 dark:text-sky-400">
                  Qualidade:
                </span>{" "}
                Vitest, Storybook, React Hook Form, Zod
              </li>

              <li>
                <span className="font-semibold text-sky-600 dark:text-sky-400">
                  IA:
                </span>{" "}
                ChatGPT, GitHub Copilot, Google Gemini
              </li>
            </ul>
          </motion.div>

          {/* CARD — SOFT SKILLS */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative bg-white dark:bg-slate-800 shadow-sm shadow-sky-500/10
                       border border-slate-200 dark:border-slate-700 rounded-xl p-6
                       before:content-[''] before:absolute before:-inset-1
                       before:bg-linear-to-r before:from-sky-500/20 before:to-sky-400/10
                       before:blur-lg before:-z-10"
          >
            <h2
              className="text-xl font-display font-semibold mb-4 flex items-center gap-2 
                           after:block after:w-10 after:h-0.5 after:bg-sky-500 after:ml-2"
            >
              <Sparkles className="w-5 h-5 text-sky-500" />
              Competências Comportamentais
            </h2>

            <ul className="list-disc pl-5 space-y-2 text-slate-700 dark:text-slate-300 font-sans">
              <li>Trabalho em equipe</li>
              <li>Comunicação</li>
              <li>Proatividade</li>
              <li>Organização</li>
              <li>Criatividade</li>
            </ul>
          </motion.div>

          {/* CARD — IDIOMAS */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative bg-white dark:bg-slate-800 shadow-sm shadow-sky-500/10
                       border border-slate-200 dark:border-slate-700 rounded-xl p-6
                       before:content-[''] before:absolute before:-inset-1
                       before:bg-linear-to-r before:from-sky-500/20 before:to-sky-400/10
                       before:blur-lg before:-z-10"
          >
            <h2
              className="text-xl font-display font-semibold mb-4 flex items-center gap-2 
                           after:block after:w-10 after:h-0.5 after:bg-sky-500 after:ml-2"
            >
              <Languages className="w-5 h-5 text-sky-500" />
              Idiomas
            </h2>

            <ul className="space-y-2 text-slate-700 dark:text-slate-300 font-sans">
              <li>
                <strong className="text-sky-600 dark:text-sky-400">
                  Português:
                </strong>{" "}
                Nativo
              </li>

              <li>
                <strong className="text-sky-600 dark:text-sky-400">
                  Inglês:
                </strong>{" "}
                Avançado (Experiência como Professor de Inglês)
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
