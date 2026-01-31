import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const schema = z.object({
    name: z.string().min(2, "El nombre es requerido"),
    email: z.string().email("Email inválido"),
    message: z.string().min(10, "El mensaje debe ser más detallado"),
});

type FormData = z.infer<typeof schema>;

export function Contact() {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
        resolver: zodResolver(schema),
    });

    const onSubmit = async (data: FormData) => {
        console.log(data);
        await new Promise(resolve => setTimeout(resolve, 1000));
        alert("Mensaje enviado. Nos pondremos en contacto pronto.");
    };

    return (
        <section id="contact" className="py-32 bg-[#030303] text-white relative">
            <div className="container mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
                    <div>
                        <h2 className="text-5xl md:text-7xl font-serif mb-8 text-white">Contacto</h2>
                        <p className="text-zinc-400 text-lg mb-12 max-w-md">
                            Inicie una conversación confidencial sobre su situación legal.
                        </p>
                        
                        <div className="space-y-8">
                            <div>
                                <h4 className="text-[#C6A87C] text-xs uppercase tracking-widest mb-2">Ubicación</h4>
                                <p className="text-xl font-serif">Oaxaca de Juárez, México</p>
                            </div>
                            <div>
                                <h4 className="text-[#C6A87C] text-xs uppercase tracking-widest mb-2">Email</h4>
                                <p className="text-xl font-serif">contacto@mba-legal.mx</p>
                            </div>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-12">
                        <div className="space-y-2">
                            <input
                                {...register("name")}
                                className="w-full bg-transparent border-b border-white/20 py-4 text-xl focus:outline-none focus:border-[#C6A87C] transition-colors placeholder:text-zinc-700"
                                placeholder="NOMBRE COMPLETO"
                            />
                            {errors.name && <span className="text-xs text-red-500">{errors.name.message}</span>}
                        </div>

                        <div className="space-y-2">
                            <input
                                {...register("email")}
                                className="w-full bg-transparent border-b border-white/20 py-4 text-xl focus:outline-none focus:border-[#C6A87C] transition-colors placeholder:text-zinc-700"
                                placeholder="CORREO ELECTRÓNICO"
                            />
                            {errors.email && <span className="text-xs text-red-500">{errors.email.message}</span>}
                        </div>

                        <div className="space-y-2">
                            <textarea
                                {...register("message")}
                                rows={3}
                                className="w-full bg-transparent border-b border-white/20 py-4 text-xl focus:outline-none focus:border-[#C6A87C] transition-colors placeholder:text-zinc-700 resize-none"
                                placeholder="DETALLES DE LA CONSULTA"
                            />
                            {errors.message && <span className="text-xs text-red-500">{errors.message.message}</span>}
                        </div>

                        <Button 
                            type="submit" 
                            className="w-full bg-white text-black hover:bg-[#C6A87C] hover:text-white rounded-none py-6 text-lg tracking-widest uppercase transition-all"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? "Enviando..." : "Enviar Mensaje"}
                        </Button>
                    </form>
                </div>
            </div>
            
            {/* Map Background Effect */}
            <div className="w-full h-64 mt-24 grayscale invert contrast-125 brightness-75 opacity-20 pointer-events-none overflow-hidden">
                 <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d61066.96344677764!2d-96.7609646706909!3d17.06044798826668!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85c7224027d75455%3A0xbd86e7825ee6d343!2sOaxaca%2C%20Oax.!5e0!3m2!1sen!2smx!4v1709229000000!5m2!1sen!2smx" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen 
                    loading="lazy"
                ></iframe>
            </div>
        </section>
    );
}