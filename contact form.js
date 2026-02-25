'use client';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Youtube, MapPin } from 'lucide-react';

type FormData = {
  name: string;
  email: string;
  message: string;
};

export default function ContactForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    // Simulate send
    console.log(data);
    alert('Message sent! (demo)');
  };

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      className="glass p-12 rounded-3xl max-w-2xl mx-auto space-y-6"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      <h2 className="text-4xl font-bold text-center bg-gradient-to-r from-terracotta to-sky bg-clip-text text-transparent">
        Get In Touch
      </h2>
      <div className="grid md:grid-cols-2 gap-6">
        <motion.div className="space-y-2">
          <input
            {...register('name', { required: 'Name required' })}
            placeholder="Your Name"
            className="glass w-full p-4 rounded-2xl focus:neon-glow focus:outline-none transition-all"
          />
          {errors.name && <p className="text-red-400 text-sm">{errors.name.message}</p>}
        </motion.div>
        <motion.div className="space-y-2">
          <input
            {...register('email', { required: 'Email required' })}
            type="email"
            placeholder="your@email.com"
            className="glass w-full p-4 rounded-2xl focus:neon-glow focus:outline-none transition-all"
          />
          {errors.email && <p className="text-red-400 text-sm">{errors.email.message}</p>}
        </motion.div>
      </div>
      <motion.textarea
        {...register('message', { required: 'Message required' })}
        placeholder="Tell me about your project..."
        rows={5}
        className="glass w-full p-4 rounded-2xl focus:neon-glow focus:outline-none transition-all resize-none"
      />
      {errors.message && <p className="text-red-400 text-sm">{errors.message.message}</p>}
      <motion.button
        type="submit"
        className="w-full glass p-6 rounded-2xl font-bold bg-terracotta/20 hover:bg-terracotta/50 neon-glow transition-all"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        Send Message
      </motion.button>
      <div className="flex flex-wrap gap-4 justify-center pt-8 border-t border-white/20">
        <a href="mailto:jyothi@example.com" className="glass p-4 rounded-2xl hover:neon-glow"><Mail /></a>
        <a href="https://github.com/jyothi" className="glass p-4 rounded-2xl hover:neon-glow"><Github /></a>
        <a href="https://linkedin.com/in/jyothi" className="glass p-4 rounded-2xl hover:neon-glow"><Linkedin /></a>
        <a href="https://youtube.com/@jyothi" className="glass p-4 rounded-2xl hover:neon-glow"><Youtube /></a>
      </div>
      <div className="flex items-center gap-2 opacity-70 mt-8">
        <MapPin size={20} />
        <span>Chennai, India | Originally from Munnar/Palakkad</span>
      </div>
    </motion.form>
  );
}
