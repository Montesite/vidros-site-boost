import { Droplets, Wine, CircleDot, Shield } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Droplets,
      title: "Potes de vidro",
      description: "Ampla variedade de tamanhos e modelos de potes para conservas, geleias, mel e muito mais.",
      features: ["Diversos tamanhos", "Qualidade garantida", "Lavação profissional"]
    },
    {
      icon: Wine,
      title: "Garrafas",
      description: "Garrafas para bebidas, azeites, vinagres e outros líquidos, com diversos formatos disponíveis.",
      features: ["Vários modelos", "Resistentes", "Higienizadas"]
    },
    {
      icon: CircleDot,
      title: "Tampas",
      description: "Tampas de diversos tipos e tamanhos, perfeitas para vedar suas embalagens com segurança.",
      features: ["Diversos tipos", "Boa vedação", "Compatíveis"]
    },
    {
      icon: Shield,
      title: "Lacres",
      description: "Lacres de segurança para garantir a inviolabilidade e qualidade dos seus produtos.",
      features: ["Segurança total", "Diversos modelos", "Fácil aplicação"]
    }
  ];

  return (
    <section id="servicos" className="py-12 sm:py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-12 md:mb-16 animate-fade-in">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-3 sm:mb-4">
              Nossos produtos
            </h2>
            <div className="w-20 sm:w-24 h-1 bg-accent mx-auto mb-4 sm:mb-6"></div>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
              Tudo que você precisa em embalagens de vidro
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div 
                  key={index} 
                  className="bg-card rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 sm:p-8 border border-border group hover:border-primary/30 animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                    <div className="bg-primary/10 p-3 sm:p-4 rounded-xl group-hover:bg-primary/20 transition-colors duration-300 mx-auto sm:mx-0">
                      <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-primary" />
                    </div>
                    <div className="flex-1 text-center sm:text-left">
                      <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-2 sm:mb-3 group-hover:text-primary transition-colors duration-300">
                        {service.title}
                      </h3>
                      <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4 leading-relaxed">
                        {service.description}
                      </p>
                      <ul className="space-y-2">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 sm:mt-10 md:mt-12 text-center px-4">
            <a
              href="https://wa.me/5535999541495"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent text-accent-foreground px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg hover:opacity-90 transition-all duration-300 shadow-md hover:shadow-lg inline-block w-full sm:w-auto"
            >
              Solicite um orçamento
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
