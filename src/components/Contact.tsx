import { MapPin, Phone, Mail, Clock } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: "Telefones",
      content: ["(35) 99954-1495", "(35) 99850-6999"],
      link: "https://wa.me/5535999541495"
    },
    {
      icon: Mail,
      title: "E-mail",
      content: ["julianasalvi.2016@gmail.com"],
      link: "mailto:julianasalvi.2016@gmail.com"
    },
    {
      icon: MapPin,
      title: "Endereço",
      content: ["Chácara Santa Edwirges", "Bairro da Sovis"],
      link: null
    },
    {
      icon: Clock,
      title: "Horário de funcionamento",
      content: [
        "Segunda a Quinta: 07:00 - 11:00 e 12:00 - 17:00",
        "Sexta: 07:00 - 11:00 e 12:00 - 16:00"
      ],
      link: null
    }
  ];

  return (
    <section id="contato" className="py-12 sm:py-16 md:py-20 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-12 md:mb-16 animate-fade-in">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-3 sm:mb-4">
              Entre em contato
            </h2>
            <div className="w-20 sm:w-24 h-1 bg-accent mx-auto mb-4 sm:mb-6"></div>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
              Estamos prontos para atender você
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-10 md:mb-12">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              const content = (
                <div 
                  className="bg-card rounded-xl shadow-md p-5 sm:p-6 border border-border hover:shadow-lg transition-all duration-300 h-full animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="bg-primary/10 p-3 sm:p-4 rounded-xl mb-3 sm:mb-4">
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2 sm:mb-3">
                      {info.title}
                    </h3>
                    <div className="space-y-1">
                      {info.content.map((line, idx) => (
                        <p key={idx} className="text-muted-foreground text-xs sm:text-sm break-words">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              );

              return info.link ? (
                <a
                  key={index}
                  href={info.link}
                  target={info.link.startsWith('http') ? "_blank" : undefined}
                  rel={info.link.startsWith('http') ? "noopener noreferrer" : undefined}
                  className="block"
                >
                  {content}
                </a>
              ) : (
                <div key={index}>
                  {content}
                </div>
              );
            })}
          </div>

          <div className="bg-card rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6 md:p-8 border border-border animate-fade-in">
            <div className="aspect-video w-full rounded-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3708.8!2d-45.0!3d-22.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDAyJzAwLjAiUyA0NcKwMDAnMDAuMCJX!5e0!3m2!1spt-BR!2sbr!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização RJ Vidros"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
