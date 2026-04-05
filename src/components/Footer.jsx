import { Instagram, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-charcoal text-ivory py-20 px-6 md:px-12">
      <div className="max-w-screen-2xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-4xl font-serif font-bold mb-6">ARCHITĒT</h2>
          <p className="text-stone-400 max-w-sm mb-8">
            Award-winning architectural studio creating sustainable, luxury living spaces across the globe.
          </p>
          <div className="flex space-x-6 text-stone-400">
            <a href="#" className="hover:text-white transition-colors"><Instagram size={24} /></a>
            <a href="#" className="hover:text-white transition-colors"><Twitter size={24} /></a>
            <a href="#" className="hover:text-white transition-colors"><Linkedin size={24} /></a>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold uppercase tracking-widest mb-6 text-stone-200">Studio</h3>
          <ul className="space-y-4 text-stone-400">
            <li><a href="#" className="hover:text-white transition-colors">About</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Team</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Awards</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-bold uppercase tracking-widest mb-6 text-stone-200">Contact</h3>
          <ul className="space-y-4 text-stone-400">
            <li>123 Architecture Blvd</li>
            <li>New York, NY 10012</li>
            <li>+1 (555) 123-4567</li>
            <li>hello@architet.com</li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-screen-2xl mx-auto mt-20 pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between text-stone-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Architēt Studio. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
