import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
    return (
        <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20 bg-[#030303] text-white">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-r from-[#030303] via-[#030303]/90 to-transparent z-10" />
                <img 
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop" 
                    alt="Legal Architecture" 
                    className="w-full h-full object-cover opacity-40 grayscale"
                />
            </div>

            <div className="container px-6 md:px-12 relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-8">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="mb-8"
                    >
                        <span className="text-[#C6A87C] text-xs uppercase tracking-[0.4em] border-b border-[#C6A87C] pb-2">
                            Despacho MBA. Est. 2024. Oaxaca, MX.
                        </span>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="font-serif text-5xl md:text-8xl lg:text-9xl leading-[0.9] mb-12"
                    >
                        <span className="block text-white/40 italic text-4xl md:text-6xl mb-4 font-light">Reinventing</span>
                        <span className="block text-white font-bold">LEGAL</span>
                        <span className="block text-[#C6A87C] ml-12 md:ml-32">DEFENSE</span>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <Button 
                            size="lg" 
                            className="bg-transparent border border-white text-white hover:bg-white hover:text-black rounded-none px-10 py-8 text-lg tracking-widest uppercase transition-all duration-300"
                            onClick={() => window.location.href = '#contact'}
                        >
                            Consulta Estratégica
                            <ArrowRight className="ml-4 w-5 h-5" />
                        </Button>
                    </motion.div>
                </div>

                {/* Floating Card Element */}
                <motion.div 
                    className="hidden lg:block lg:col-span-4 relative"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6, duration: 1 }}
                >
                    <div className="aspect-[3/4] bg-[#111] border border-white/10 p-8 flex flex-col justify-between relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-[#C6A87C]/10 rounded-bl-full" />
                        <div className="text-4xl font-serif text-[#C6A87C]">"</div>
                        <p className="text-zinc-400 font-light leading-relaxed">
                            La justicia no es un concepto abstracto, es una práctica diaria de precisión y estrategia.
                        </p>
                        <div className="border-t border-white/10 pt-4">
                            <p className="text-xs uppercase tracking-widest text-white">Est. 2024 | Top Tier Firm</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}