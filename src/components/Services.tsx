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
    <section id="servicos" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Nossos produtos
            </h2>
            <div className="w-24 h-1 bg-accent mx-auto mb-6"></div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Tudo que você precisa em embalagens de vidro
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div 
                  key={index} 
                  className="bg-card rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-8 border border-border group hover:border-primary/30 animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start gap-6">
                    <div className="bg-primary/10 p-4 rounded-xl group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                        {service.title}
                      </h3>
                      <p className="text-muted-foreground mb-4 leading-relaxed">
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

          <div className="mt-12 text-center">
            <a
              href="https://wa.me/5535999541495"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent text-accent-foreground px-8 py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition-all duration-300 shadow-md hover:shadow-lg inline-block"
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
