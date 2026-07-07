import { motion } from "framer-motion";
import { CheckCircle, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../Components/Header";

const floating = {
  animate: {
    y: [-10, 10, -10],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

const PaymentSuccess = () => {
  return (
    <>
    <Header/>
    <div className="min-h-screen bg-white flex items-center justify-center px-8">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">

        {/* Left */}
        <div>
          <motion.h1
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-5xl font-serif text-blue-700 mb-5"
          >
            Congratulations!
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: .2 }}
            className="text-gray-600 text-lg leading-8 mb-8"
          >
            Your payment was completed successfully.
            <br />
            Thank you for shopping with us.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: .4 }}
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-md transition"
            >
              <ArrowLeft size={18} />
              Continue Shopping
            </Link>
          </motion.div>
        </div>

        {/* Right */}
        <div className="flex justify-center">
          <div className="relative w-80 h-80 flex items-center justify-center">

            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                variants={floating}
                animate="animate"
                transition={{ delay: i * .2 }}
                className="absolute bg-cyan-100 rounded-full"
                style={{
                  width: `${40 + i * 18}px`,
                  height: "20px",
                  transform: `rotate(${i * 25}deg) translateY(${90 + i * 6}px)`
                }}
              />
            ))}

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                duration: .7,
                type: "spring",
                stiffness: 120,
              }}
              className="w-48 h-48 rounded-full bg-cyan-400 flex items-center justify-center shadow-xl z-10"
            >
              <CheckCircle
                size={100}
                color="white"
                strokeWidth={2.2}
              />
            </motion.div>
          </div>
        </div>

      </div>
    </div>
    </>
  );
};

export default PaymentSuccess;