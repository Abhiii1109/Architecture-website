import { ArrowRight } from 'lucide-react';

const CTA = () => {
  return (
    <section className="py-32 px-6 md:px-12 bg-charcoal text-ivory text-center">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8">Ready to build your legacy?</h2>
        <p className="text-xl text-stone-400 mb-12 font-light max-w-2xl mx-auto">
          Let's discuss how we can bring your architectural vision to life with precision and elegance.
        </p>
        <a 
          href="#contact" 
          className="inline-flex items-center space-x-3 px-8 py-4 bg-ivory text-charcoal font-medium uppercase tracking-widest hover:bg-olive hover:text-ivory transition-all duration-300 transform hover:scale-105"
        >
          <span>Start a Project</span>
          <ArrowRight size={20} />
        </a>
      </div>
    </section>
  );
};

export default CTA;
