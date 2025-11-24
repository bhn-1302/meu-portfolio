import QRCode from "react-qr-code";

export const Contact = () => {
  const linkdinUrl = "https://www.linkedin.com/in/brenno-henrique-nascimento";
  const whatsappUrl =
    "https://api.whatsapp.com/send?phone=5512996355942&text=Olá, sou Brenno Henrique do Nascimento!";
  const emailUrl = "mailto:nascimenttobrenno1302@gmail.com";

  return (
    <section id="contact" className="py-10 cursor-default">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-semibold mb-10 font-display">
          Entre em Contato
        </h2>

        <div className="flex flex-col items-center gap-10">
          <div
            className="
              p-8 bg-neutral-900 
              border border-neutral-800 
              rounded-2xl shadow-xl shadow-black/40
              max-w-xs w-full
              hover:bg-neutral-900/75
              hover:border-neutral-700
              transition-all
            "
          >
            <h3 className="text-lg font-semibold mb-5 font-display">
              Meu LinkedIn
            </h3>

            <div className="flex justify-center overflow-hidden">
              <div className="w-full max-w-[170px]">
                <QRCode value={linkdinUrl} size={165} />
              </div>
            </div>

            <p className="mt-4 text-neutral-400 text-sm font-sans leading-relaxed">
              Escaneie para acessar meu perfil
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center">
            <a
              href={whatsappUrl}
              target="_blank"
              className="
                px-6 py-3 rounded-lg font-medium
                bg-green-600 hover:bg-green-500
                transition-all shadow-md shadow-black/30
                w-full sm:w-auto text-center
              "
            >
              Falar no WhatsApp
            </a>

            <a
              href={emailUrl}
              target="_blank"
              className="
                px-6 py-3 rounded-lg font-medium
                bg-blue-600 hover:bg-blue-500
                transition-all shadow-md shadow-black/30
                w-full sm:w-auto text-center
              "
            >
              Enviar E-mail
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
