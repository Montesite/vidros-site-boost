import { CheckCircle2 } from "lucide-react";

const About = () => {
  const features = [
    "Mais de 20 anos de experiência no mercado",
    "Variedade completa de modelos e tamanhos",
    "Serviço profissional de lavação",
    "Tampas e lacres de qualidade",
    "Atendimento personalizado",
    "Preços competitivos no atacado"
  ];

  return (
    <section id="sobre" className="py-12 sm:py-16 md:py-20 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-12 md:mb-16 animate-fade-in">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-3 sm:mb-4">
              Sobre a RJ Vidros
            </h2>
            <div className="w-20 sm:w-24 h-1 bg-accent mx-auto mb-4 sm:mb-6"></div>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
              Tradição e qualidade em embalagens
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">
            <div className="animate-slide-in-left">
              <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4 sm:mb-6">
                Nossa história
              </h3>
              <p className="text-base sm:text-lg text-muted-foreground mb-4 sm:mb-6 leading-relaxed">
                Na RJ Vidros, estamos no mercado há mais de 20 anos, oferecendo soluções completas em embalagens. Realizamos um trabalho especializado de lavação de potes e garrafas, trabalhando com variedades e modelos que atendem às mais diversas necessidades.
              </p>
              <p className="text-base sm:text-lg text-muted-foreground mb-4 sm:mb-6 leading-relaxed">
                Trabalhamos também com tampas e lacres de alta qualidade. Aqui, o cliente encontra tudo o que procura para embalar seus produtos com segurança e qualidade.
              </p>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                Procuramos sempre atender nossos clientes da melhor forma, com dedicação e compromisso com a excelência.
              </p>
            </div>

            <div className="animate-scale-in mt-8 md:mt-0">
              <div className="bg-card rounded-xl sm:rounded-2xl shadow-lg p-6 sm:p-8 border border-border">
                <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-4 sm:mb-6">
                  Nossos diferenciais
                </h3>
                <ul className="space-y-4">
                  {features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-lg text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
