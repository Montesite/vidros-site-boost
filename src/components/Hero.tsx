import { Package, Droplet, Award } from "lucide-react";
import logoHero from "@/assets/logo-hero.png";

const Hero = () => {
  return (
    <section 
      id="inicio" 
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary via-primary to-primary/90 text-primary-foreground pt-24 sm:pt-28 md:pt-32 px-4"
    >
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-40"></div>
      
      <div className="container mx-auto relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-fade-in">
            <div className="inline-block bg-white/90 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 mb-6 sm:mb-8 border-2 sm:border-4 border-accent/60 shadow-xl">
              <img 
                src={logoHero} 
                alt="RJ Vidros - Logo" 
                className="w-48 sm:w-56 md:w-64 lg:w-80 mx-auto drop-shadow-lg"
              />
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-4 sm:mb-6 leading-tight px-2">
              RJ Vidros
            </h1>
            <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 sm:mb-8 text-primary-foreground/90 font-light px-4">
              Soluções completas em embalagens para seu negócio crescer
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl mb-8 sm:mb-10 md:mb-12 text-primary-foreground/80 max-w-2xl mx-auto px-4">
              Há mais de 20 anos no mercado, oferecemos potes, garrafas, tampas e lacres com qualidade e variedade incomparáveis
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-12 sm:mb-14 md:mb-16 px-4">
              <a
                href="https://wa.me/5535999541495"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent text-accent-foreground px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg hover:opacity-90 transition-all duration-300 shadow-lg hover:shadow-xl inline-block"
              >
                Solicite um orçamento
              </a>
              <a
                href="#servicos"
                className="bg-primary-foreground/10 text-primary-foreground border-2 border-primary-foreground/30 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg hover:bg-primary-foreground/20 transition-all duration-300 inline-block"
              >
                Nossos produtos
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mt-12 sm:mt-14 md:mt-16 animate-scale-in px-4">
            <div className="bg-primary-foreground/10 backdrop-blur-sm p-5 sm:p-6 rounded-xl border border-primary-foreground/20">
              <Package className="w-10 h-10 sm:w-12 sm:h-12 mb-3 sm:mb-4 mx-auto text-accent" />
              <h3 className="text-lg sm:text-xl font-semibold mb-2">Variedade</h3>
              <p className="text-sm sm:text-base text-primary-foreground/80">Amplo catálogo de potes e garrafas</p>
            </div>
            <div className="bg-primary-foreground/10 backdrop-blur-sm p-5 sm:p-6 rounded-xl border border-primary-foreground/20">
              <Droplet className="w-10 h-10 sm:w-12 sm:h-12 mb-3 sm:mb-4 mx-auto text-accent" />
              <h3 className="text-lg sm:text-xl font-semibold mb-2">Lavação profissional</h3>
              <p className="text-sm sm:text-base text-primary-foreground/80">Limpeza completa e higienização</p>
            </div>
            <div className="bg-primary-foreground/10 backdrop-blur-sm p-5 sm:p-6 rounded-xl border border-primary-foreground/20 sm:col-span-2 lg:col-span-1">
              <Award className="w-10 h-10 sm:w-12 sm:h-12 mb-3 sm:mb-4 mx-auto text-accent" />
              <h3 className="text-lg sm:text-xl font-semibold mb-2">20+ anos</h3>
              <p className="text-sm sm:text-base text-primary-foreground/80">Experiência e tradição no mercado</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
