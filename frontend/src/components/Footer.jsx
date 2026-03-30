import React from 'react';

function Footer() {
  return (
    <footer className="w-full py-12 px-8 mt-auto border-t border-white/5 bg-background/50 backdrop-blur-3xl relative z-10">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 w-full xl:px-4">
        <div className="font-inter text-[10px] uppercase tracking-widest text-zinc-600">
            © 2024 KINETIC ATELIER. ALL RIGHTS RESERVED.
        </div>
        <div className="flex gap-8">
            <a className="font-inter text-[10px] uppercase tracking-widest text-zinc-600 hover:text-primary transition-colors" href="#">Terms of Protocol</a>
            <a className="font-inter text-[10px] uppercase tracking-widest text-zinc-600 hover:text-primary transition-colors" href="#">Risk Disclosure</a>
            <a className="font-inter text-[10px] uppercase tracking-widest text-zinc-600 hover:text-primary transition-colors" href="#">Privacy</a>
            <a className="font-inter text-[10px] uppercase tracking-widest text-zinc-600 hover:text-primary transition-colors" href="#">Smart Contract Audit</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
