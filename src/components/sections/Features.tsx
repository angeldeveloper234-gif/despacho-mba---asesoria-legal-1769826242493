import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const areas = [
    { id: "01", title: "Derecho Corporativo", desc: "Estrategia empresarial y blindaje legal." },
    { id: "02", title: "Litigio Civil", desc: "Resolución de conflictos y protección de patrimonio." },
    { id: "03", title: "Derecho Familiar", desc: "Seguridad jurídica para lo que más importa." }
];

export function Features() {
    return (
        <section id="features" className="py-32 bg-[#030303] text-white relative">
            <div className="container mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                    <div className="lg:col-span-4">
                        <motion.h2 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-6xl font-serif mb-8 text-[#C6A87C]"
                        >
                            Áreas de <br/> Práctica
                        </motion.h2>
                        <p className="text-zinc-500 max-w-xs leading-relaxed">
                            Soluciones jurídicas integrales diseñadas para proteger sus intereses en un entorno complejo.
                        </p>
                    </div>

                    <div className="lg:col-span-8">
                        <div className="flex flex-col">
                            {areas.map((area, index) => (
                                <motion.div 
                                    key={area.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="group border-t border-white/10 py-12 flex flex-col md:flex-row md:items-center justify-between hover:bg-white/5 transition-colors px-4 cursor-pointer"
                                >
                                    <div className="flex items-baseline gap-8">
                                        <span className="text-xs font-mono text-[#C6A87C]/60">{area.id}</span>
                                        <h3 className="text-2xl md:text-4xl font-serif group-hover:text-[#C6A87C] transition-colors">
                                            {area.title}
                                        </h3>
                                    </div>
                                    <div className="flex items-center gap-8 mt-4 md:mt-0">
                                        <p className="text-sm text-zinc-500 hidden md:block">{area.desc}</p>
                                        <ArrowUpRight className="w-6 h-6 text-zinc-700 group-hover:text-[#C6A87C] transition-colors" />
                                    </div>
                                </motion.div>
                            ))}
                            <div className="border-t border-white/10" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}