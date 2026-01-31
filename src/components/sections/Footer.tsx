import { motion } from "framer-motion";

export function Footer() {
    return (
        <footer className="bg-[#030303] text-white pt-24 pb-12 border-t border-white/5">
            <div className="container mx-auto px-6 md:px-12">
                <div className="flex flex-col items-center justify-center text-center">
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-[12vw] leading-none font-serif font-bold text-[#111] select-none"
                    >
                        MBA LEGAL
                    </motion.h1>
                    
                    <div className="flex flex-col md:flex-row justify-between w-full mt-12 text-xs text-zinc-600 uppercase tracking-widest">
                        <p>© {new Date().getFullYear()} MBA Legal. Todos los derechos reservados.</p>
                        <div className="flex gap-8 mt-4 md:mt-0">
                            <a href="#" className="hover:text-[#C6A87C] transition-colors">Aviso de Privacidad</a>
                            <a href="#" className="hover:text-[#C6A87C] transition-colors">Términos</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}