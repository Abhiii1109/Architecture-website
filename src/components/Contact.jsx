const Contact = () => {
  return (
    <section id="contact" className="py-32 px-6 md:px-12 bg-ivory">
      <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row gap-16 md:gap-32">
        <div className="w-full md:w-1/2">
           <h4 className="text-olive font-bold uppercase tracking-widest mb-4 text-sm">Contact</h4>
           <h2 className="text-5xl font-serif font-bold text-charcoal mb-8">Get in Touch</h2>
           <p className="text-lg text-charcoal/80 mb-12 font-light">
             We are always interested in discussing new projects and collaborations. Drop us a line.
           </p>

           <div className="space-y-8">
             <div>
               <h5 className="font-bold text-charcoal mb-2">Office</h5>
               <p className="text-stone-600">123 Architecture Blvd, New York, NY 10012</p>
             </div>
             <div>
               <h5 className="font-bold text-charcoal mb-2">Email</h5>
               <p className="text-stone-600">hello@architet.com</p>
             </div>
             <div>
               <h5 className="font-bold text-charcoal mb-2">Phone</h5>
               <p className="text-stone-600">+1 (555) 123-4567</p>
             </div>
           </div>
        </div>

        <div className="w-full md:w-1/2">
          <form className="space-y-8">
            <div className="group">
              <label className="block text-sm uppercase tracking-widest text-stone-500 mb-2 group-focus-within:text-olive transition-colors">Name</label>
              <input 
                type="text" 
                className="w-full bg-transparent border-b border-stone-300 py-3 text-lg text-charcoal focus:outline-none focus:border-olive transition-colors"
              
              />
            </div>
            <div className="group">
              <label className="block text-sm uppercase tracking-widest text-stone-500 mb-2 group-focus-within:text-olive transition-colors">Email</label>
              <input 
                type="email" 
                className="w-full bg-transparent border-b border-stone-300 py-3 text-lg text-charcoal focus:outline-none focus:border-olive transition-colors"
                
              />
            </div>
            <div className="group">
              <label className="block text-sm uppercase tracking-widest text-stone-500 mb-2 group-focus-within:text-olive transition-colors">Message</label>
              <textarea 
                rows="4"
                className="w-full bg-transparent border-b border-stone-300 py-3 text-lg text-charcoal focus:outline-none focus:border-olive transition-colors resize-none"
                  
              ></textarea>
            </div>
            <button type="submit" className="px-10 py-4 bg-charcoal text-ivory uppercase tracking-widest hover:bg-olive transition-colors duration-300 mt-4">
              Send Messag
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
