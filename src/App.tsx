/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import EducationSkills from "./components/EducationSkills";
import Footer from "./components/Footer";
import ScrollIndicator from "./components/ScrollIndicator";
import Preloader from "./components/Preloader";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="min-h-screen bg-brand-bg">
      <Preloader onComplete={() => setIsLoading(false)} />
      
      <AnimatePresence>
        {!isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <ScrollIndicator />
            
            <main>
              <Hero />
              <Experience />
              <EducationSkills />
            </main>
            
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
