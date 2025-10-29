import { Package, Droplet, Award } from "lucide-react";
import logoHero from "@/assets/logo-hero.png";

const Hero = () => {
  return (
    <section 
      id="inicio" 
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary via-primary to-primary/90 text-primary-foreground pt-20"
    >
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-40"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-fade-in">
            <div className="inline-block bg-white/90 backdrop-blur-sm rounded-2xl p-8 mb-8 border-4 border-accent/60 shadow-xl">
              <img 
                src={logoHero} 
                alt="RJ Vidros - Logo" 
                className="w-64 md:w-80 mx-auto drop-shadow-lg"
              />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              RJ Vidros
            </h1>
            <h2 className="text-xl md:text-2xl mb-8 text-primary-foreground/90 font-light">
              Soluções completas em embalagens para seu negócio crescer
            </h2>
            <p className="text-lg md:text-xl mb-12 text-primary-foreground/80 max-w-2xl mx-auto">
              Há mais de 20 anos no mercado, oferecemos potes, garrafas, tampas e lacres com qualidade e variedade incomparáveis
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <a
                href="https://wa.me/5535999541495"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent text-accent-foreground px-8 py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition-all duration-300 shadow-lg hover:shadow-xl inline-block"
              >
                Solicite um orçamento
              </a>
              <a
                href="#servicos"
                className="bg-primary-foreground/10 text-primary-foreground border-2 border-primary-foreground/30 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-foreground/20 transition-all duration-300 inline-block"
              >
                Nossos produtos
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 animate-scale-in">
            <div className="bg-primary-foreground/10 backdrop-blur-sm p-6 rounded-xl border border-primary-foreground/20">
              <Package className="w-12 h-12 mb-4 mx-auto text-accent" />
              <h3 className="text-xl font-semibold mb-2">Variedade</h3>
              <p className="text-primary-foreground/80">Amplo catálogo de potes e garrafas</p>
            </div>
            <div className="bg-primary-foreground/10 backdrop-blur-sm p-6 rounded-xl border border-primary-foreground/20">
              <Droplet className="w-12 h-12 mb-4 mx-auto text-accent" />
              <h3 className="text-xl font-semibold mb-2">Lavação profissional</h3>
              <p className="text-primary-foreground/80">Limpeza completa e higienização</p>
            </div>
            <div className="bg-primary-foreground/10 backdrop-blur-sm p-6 rounded-xl border border-primary-foreground/20">
              <Award className="w-12 h-12 mb-4 mx-auto text-accent" />
              <h3 className="text-xl font-semibold mb-2">20+ anos</h3>
              <p className="text-primary-foreground/80">Experiência e tradição no mercado</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
