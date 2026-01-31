import { motion } from "framer-motion";

export function Testimonials() {
    return (
        <section id="testimonials" className="py-32 bg-[#050505] text-white overflow-hidden">
            <div className="container mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-white/5">
                    {/* Image Side */}
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative h-[500px] lg:h-auto overflow-hidden"
                    >
                        <img 
                            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop" 
                            alt="Client Success" 
                            className="absolute inset-0 w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                        />
                        <div className="absolute inset-0 bg-[#C6A87C]/10 mix-blend-overlay" />
                    </motion.div>

                    {/* Text Side */}
                    <div className="flex flex-col justify-center p-12 lg:p-24 bg-[#080808]">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className="w-12 h-1 bg-[#C6A87C] mb-12" />
                            <blockquote className="font-serif text-3xl md:text-4xl leading-tight mb-12">
                                "La Lic. Balderas redefinió nuestra estrategia legal con precisión quirúrgica. Un aliado indispensable."
                            </blockquote>
                            <div>
                                <cite className="not-italic font-bold text-white block tracking-wide">Director General</cite>
                                <span className="text-[#C6A87C] text-sm uppercase tracking-widest">Grupo Oaxaca</span>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}