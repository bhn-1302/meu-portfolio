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
            Sou Desenvolvedor Front-End em início de carreira, com uma base
            sólida em HTML5, CSS3, JavaScript (ES6+), React com Vite,
            TypeScript, Tailwind CSS, Zustand e integração com APIs REST. Também
            tenho experiência com Git/GitHub, testes com Jest, e conhecimentos
            fundamentais de Node.js, Express, SQL e DBeaver, permitindo
            compreender o fluxo completo de uma aplicação e colaborar com
            equipes de back-end. Atualmente, estudo e aplico ferramentas de IA
            generativa, como ChatGPT e Google Gemini, tanto para acelerar
            processos de desenvolvimento quanto para integrar recursos
            inteligentes a projetos reais.
          </p>

          <p className="text-[17px] text-slate-700 dark:text-slate-300 font-sans leading-relaxed tracking-wide">
            Minha trajetória sempre teve o front-end como foco principal — é
            onde me sinto motivado, produtivo e criativo. Estudei back-end para
            ampliar minha visão, mas percebi que meu ponto forte está em
            construir interfaces, pensar na experiência do usuário e transformar
            ideias em algo visual e funcional. Ultimamente, venho explorando
            como a IA pode melhorar a experiência do usuário, automatizar partes
            do fluxo de desenvolvimento e apoiar decisões técnicas durante o
            projeto.
          </p>

          <p className="text-[17px] text-slate-700 dark:text-slate-300 font-sans leading-relaxed tracking-wide">
            Concluí minha formação em Desenvolvimento Web, passando por lógica
            de programação, consumo de APIs com Fetch, manipulação do DOM,
            React, TypeScript e estilização moderna com Tailwind. Hoje continuo
            evoluindo através de projetos e estudos constantes, sempre buscando
            dominar as ferramentas que fazem sentido para minha atuação.
          </p>

          <p className="text-[17px] text-slate-700 dark:text-slate-300 font-sans leading-relaxed tracking-wide">
            Sou dedicado, proativo e organizado, com facilidade em trabalhar em
            equipe e resolver problemas. Busco minha primeira oportunidade como
            Desenvolvedor Front-End Júnior para aplicar meus conhecimentos,
            evoluir constantemente e contribuir com soluções modernas —
            inclusive utilizando ferramentas de IA de forma responsável e
            produtiva.
          </p>
        </motion.div>

        {/* =======================
            COLUNA DIREITA — CARDS
        ======================== */}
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
                HTML5, CSS3, JavaScript (ES6+), TypeScript, React (Vite),
                Tailwind CSS, Context API, Zustand
              </li>
              <li>
                <span className="font-semibold text-sky-600 dark:text-sky-400">
                  Back-End (Fundamentos):
                </span>{" "}
                Node.js, Express.js, SQL, PostgreSQL, DBeaver, Docker (básico)
              </li>
              <li>
                <span className="font-semibold text-sky-600 dark:text-sky-400">
                  Ferramentas:
                </span>{" "}
                Git, GitHub, Figma, VSCode, ChatGPT, Google Gemini.
              </li>
              <li>
                <span className="font-semibold text-sky-600 dark:text-sky-400">
                  Práticas:
                </span>{" "}
                DOM Manipulation, API Consumption (Fetch), Testes (Jest)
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
                Avançado
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
