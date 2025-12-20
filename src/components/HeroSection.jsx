import { motion } from "framer-motion";
import { useState } from "react";
import LaptopImage from "../assets/computer.png";
import cursor from "../assets/cursor.png";

const HeroSection = () => {
  const [quote, setQuote] = useState("");
  const [isVisible, setIsVisible] = useState(false);

  const programmingQuotes = [
    "الجمال في البرمجة يأتي من البساطة",
    "البرمجة هي فن تحويل الأفكار إلى واقع باستخدام الكود",
    "أفضل طريقة للتعلم هي أن تكتب الأكواد، وتكتشف الأخطاء وتتعلم منها",
    "التعلم من الأخطاء هو جزء من البرمجة، ولا يجب أن تخاف من ارتكابها",
    "الكود النظيف يعكس عقلية مرتبة وواضحة",
  ];

  const showRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * programmingQuotes.length);
    setQuote(programmingQuotes[randomIndex]);
    setIsVisible(true);

    setTimeout(() => {
      setIsVisible(false);
    }, 8000);
  };

  return (
    <section
      id="home"
      className="h-screen relative flex items-center justify-center overflow-hidden px-8 md:px-16"
      style={{
        fontFamily: "'Poppins', sans-serif",
        background: "radial-gradient(circle at top left, #1e1e2f, #3b0f61, #1e1e2f)",
      }}
    >
      {/* خلفية نجوم أو تأثير حركي */}
      <motion.div
        className="absolute inset-0"
        animate={{ opacity: [0.7, 0.9, 0.7] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between w-full max-w-7xl space-y-10 md:space-y-0">
        {/* النصوص */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="w-full md:w-1/2 text-center md:text-left space-y-6"
        >
          <motion.h1
            className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-500"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            style={{ textShadow: "0px 4px 8px rgba(0,0,0,0.5)" }}
          >
            <span className="block">Welcome to</span>
            <span className="block text-pink-500">Sereen's World</span>
          </motion.h1>

          <motion.p
            className="text-gray-300 text-lg md:text-xl mt-4 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3 }}
          >
            I’m <span className="text-pink-400 font-bold">Sereen</span>, a
            creative web developer passionate about turning ideas into <br /> 
            <span className="text-indigo-400 font-semibold">beautiful experiences</span>.
          </motion.p>

          <motion.button
            onClick={showRandomQuote}
            className="mt-8 bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-8 py-4 text-lg font-semibold rounded-full shadow-lg hover:shadow-2xl transform hover:scale-110 transition-all duration-300"
            whileHover={{ scale: 1.1, rotate: [0, 2, -2, 0] }}
            whileTap={{ scale: 0.95 }}
            style={{ cursor: `url(${cursor}), pointer`, fontFamily: "'Poppins', sans-serif" }}
          >
            Show a Programming Quote
          </motion.button>

          {isVisible && (
            <motion.div
              className="mt-6 p-6 bg-gradient-to-r from-purple-700 to-indigo-800 rounded-2xl text-white italic text-lg font-semibold shadow-2xl"
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              animate={{
                opacity: 1,
                y: 0,
                rotate: [0, 2, -2, 0],
                scale: [1, 1.05, 1],
              }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              style={{ textShadow: "0px 4px 12px rgba(0,0,0,0.7)" }}
            >
              "{quote}"
            </motion.div>
          )}
        </motion.div>

        {/* صورة الكمبيوتر */}
        <motion.div
          className="hidden md:block w-full md:w-4/12 relative"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.img
            src={LaptopImage}
            alt="Laptop"
            className="rounded-xl shadow-2xl w-full"
            animate={{
              scale: [1, 1.05, 1],
              rotate: [0, 3, -3, 0],
              y: [0, -10, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
