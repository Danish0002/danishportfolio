import emailjs from "@emailjs/browser";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import ContactSvg from "./ContactSvg";
import { Sparkles } from "lucide-react";

/* ───────── animation variants ───────── */
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { x: -40, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 90 },
  },
};

const svgVariants = {
  hidden: { rotate: -5, opacity: 0, scale: 0.9 },
  visible: {
    rotate: 0,
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 60, delay: 0.3 },
  },
};

const Contact = () => {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const ref = useRef();
  const form = useRef();
  const isInView = useInView(ref, { once: false, amount: 0.2 });

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs
      .sendForm(
        import.meta.env.VITE_SERVICE_ID,
        import.meta.env.VITE_TEMPLATE_ID,
        form.current,
        {
          publicKey: import.meta.env.VITE_PUBLIC_KEY,
        }
      )
      .then(
        () => {
          setSuccess(true);
          setError(false);
          form.current.reset();
        },
        (error) => {
          console.error(error);
          setError(true);
          setSuccess(false);
        }
      );
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="relative w-full h-screen max-h-screen snap-start snap-always flex flex-col justify-center items-center bg-white px-4 sm:px-8 py-6 overflow-hidden text-slate-900"
    >
      {/* Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-sky-200/35 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-blue-200/30 rounded-full blur-[140px] pointer-events-none" />

      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e90d_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e90d_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />


      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-6 lg:gap-12 relative z-10 my-auto">
        {/* Form Column */}
        <motion.form
          ref={form}
          onSubmit={sendEmail}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="w-full max-w-md mx-auto bg-slate-50/95 border border-slate-200 shadow-xl rounded-2xl p-5 sm:p-6 space-y-3.5 backdrop-blur-xl"
        >
          <motion.div variants={itemVariants} className="text-center space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 border border-sky-300/60">
              <Sparkles className="w-3.5 h-3.5 text-sky-500" />
              <span className="text-[11px] font-semibold tracking-wider text-sky-700 uppercase">
                Get In Touch
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Let's Keep In <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 via-blue-600 to-sky-400">Touch</span>
            </h1>
          </motion.div>

          {/* Name */}
          <motion.div variants={itemVariants} className="flex flex-col">
            <label className="text-xs font-semibold text-slate-700 mb-1">Name</label>
            <input
              type="text"
              name="user_username"
              required
              placeholder="John Doe"
              className="p-2.5 text-xs sm:text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 transition text-slate-900"
            />
          </motion.div>

          {/* Email */}
          <motion.div variants={itemVariants} className="flex flex-col">
            <label className="text-xs font-semibold text-slate-700 mb-1">Email</label>
            <input
              type="email"
              name="user_email"
              required
              placeholder="john@gmail.com"
              className="p-2.5 text-xs sm:text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 transition text-slate-900"
            />
          </motion.div>

          {/* Message */}
          <motion.div variants={itemVariants} className="flex flex-col">
            <label className="text-xs font-semibold text-slate-700 mb-1">Message</label>
            <textarea
              rows={3}
              name="user_message"
              required
              placeholder="Write your message..."
              className="p-2.5 text-xs sm:text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 transition resize-none text-slate-900"
            />
          </motion.div>

          {/* Submit */}
          <motion.button
            variants={itemVariants}
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-3 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-md shadow-sky-200 transition-all duration-200"
          >
            Send Message
          </motion.button>

          {/* Feedback */}
          <div className="text-center min-h-[18px]">
            {success && <p className="text-emerald-600 font-medium text-xs">Message sent successfully!</p>}
            {error && <p className="text-rose-600 font-medium text-xs">Oops, something went wrong.</p>}
          </div>
        </motion.form>

        {/* SVG Column */}
        <motion.div
          variants={svgVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="w-full hidden md:flex justify-center items-center"
        >
          <ContactSvg className="w-56 h-56 lg:w-80 lg:h-80 xl:w-96 xl:h-96 opacity-95" />
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
