"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import GradientButton from "../GradientButton"
import { ArrowRight } from "lucide-react";

export default function MessageScreen({ onNext }) {
    const [flipped, setFlipped] = useState(false);

    return (
        <div className="px-4 md:px-6 py-10 text-center">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-3xl md:text-5xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-fuchsia-400 to-purple-400 drop-shadow mb-6 leading-tight"
            >
                A Special Message
            </motion.h2>

            <div className="mx-auto relative w-full max-w-3xl flex justify-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className=" h-auto max-w-xl bg-gradient-to-br from-pink-200 via-pink-100 to-pink-50 rounded-2xl shadow-lg p-4 md:p-6 text-center"
                >
                    <p className="text-[#301733] text-base md:text-lg leading-relaxed overflow-y-auto max-h-[400px] pr-2">
                        Happiest Birthday, my best friend! 💗
                        <br />
                        <br />
                        Today is all about celebrating you—the incredible, bright, beautifully kind soul that you are. I hope you truly feel how loved and appreciated you are, not just today, but every single day. You have this rare ability to make everyone around you feel seen, supported, and cared for, and that's something magical.
                        <br />
                        <br />
                        Thank you for being my constant, my laughter, my comfort, my chaos, and my peace. Life is so much brighter because you're in it, and I'm endlessly grateful for every memory we've made and all the ones waiting ahead. You deserve every bit of joy, success, and love the world has to offer.
                        <br />
                        <br />
                        May this year surprise you in the best ways. May it bring dreams turning real, new adventures, and happiness that sticks around. Keep shining the way only you can—you're truly one of a kind, and I'm so lucky to call you my best friend.
                        <br />
                        - Siva
                    </p>
                </motion.div>
            </div>
        </div>
    )
}