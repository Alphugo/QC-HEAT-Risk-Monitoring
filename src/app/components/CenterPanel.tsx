import { motion, AnimatePresence } from "motion/react";
import { ConstructionWorker, TrafficEnforcer, Student, StreetVendor } from "./Characters";
import { RiskInfo, getDoleText, SUBJECTS } from "./heatUtils";

const CharacterComponents = [ConstructionWorker, StreetVendor, TrafficEnforcer, Student];

interface CenterPanelProps {
  risk: RiskInfo;
  selectedSubject: number;
  temperature: number;
  humidity: number;
  heatIndex: number;
}

export function CenterPanel({ risk, selectedSubject, temperature, humidity, heatIndex }: CenterPanelProps) {
  const Char = CharacterComponents[selectedSubject];
  const subject = SUBJECTS[selectedSubject];
  const doleText = getDoleText(risk.level, subject.label);
  const isExtreme = risk.level === "EXTREME DANGER";
  const isDanger = risk.level === "DANGER" || isExtreme;
  const sweatDrops = temperature > 32 ? (temperature > 45 ? 6 : temperature > 38 ? 4 : 2) : 0;

  return (
    <div className="flex flex-col gap-3 h-full" style={{ minWidth: 0 }}>

      {/* Risk Level Banner */}
      <motion.div
        className="relative overflow-hidden rounded-2xl flex items-center justify-center py-4"
        animate={{
          boxShadow: isExtreme
            ? [`0 0 30px ${risk.glow}`, `0 0 60px ${risk.glow}`, `0 0 30px ${risk.glow}`]
            : [`0 0 15px ${risk.glow}`, `0 0 30px ${risk.glow}`, `0 0 15px ${risk.glow}`],
        }}
        transition={{ duration: isExtreme ? 0.8 : 2, repeat: Infinity, ease: "easeInOut" }}
        style={{ background: `linear-gradient(135deg, ${risk.bg}, rgba(0,0,0,0.4))`, border: `1px solid ${risk.color}33` }}
      >
        {/* Pulse BG for extreme */}
        {isExtreme && (
          <motion.div
            className="absolute inset-0"
            animate={{ opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 0.7, repeat: Infinity }}
            style={{ background: `radial-gradient(circle, ${risk.color}22, transparent 70%)` }}
          />
        )}
        <motion.div
          key={risk.level}
          className="relative font-black tracking-widest text-center"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={isExtreme
            ? { scale: [1, 1.04, 1], opacity: 1 }
            : { scale: 1, opacity: 1 }}
          transition={isExtreme
            ? { scale: { duration: 0.8, repeat: Infinity }, opacity: { duration: 0.3 } }
            : { duration: 0.3 }}
          style={{
            fontSize: "clamp(1.4rem, 3.5vw, 2rem)",
            color: risk.color,
            textShadow: `0 0 30px ${risk.glow}, 0 0 60px ${risk.glow}`,
          }}
        >
          {risk.level}
        </motion.div>
      </motion.div>

      {/* Character Display */}
      <div
        className="relative flex-1 rounded-2xl overflow-hidden flex items-center justify-center"
        style={{
          background: `radial-gradient(ellipse at center, ${risk.bg} 0%, #0A1628 80%)`,
          border: `1px solid ${risk.color}22`,
          minHeight: 200,
        }}
      >
        {/* Animated background color */}
        <motion.div
          className="absolute inset-0"
          animate={{ opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: isDanger ? 1.5 : 3, repeat: Infinity }}
          style={{ background: `radial-gradient(ellipse at center, ${risk.color}30, transparent 70%)` }}
        />

        {/* Heat haze lines */}
        {isDanger && Array.from({ length: 5 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute inset-x-0"
            style={{ height: 2, background: `linear-gradient(90deg, transparent, ${risk.color}30, transparent)`, top: `${20 + i * 15}%` }}
            animate={{ x: ["-100%", "100%"], opacity: [0, 0.8, 0] }}
            transition={{ duration: 1.5 + i * 0.2, repeat: Infinity, delay: i * 0.3, ease: "linear" }}
          />
        ))}

        {/* Rising heat particles */}
        {isDanger && Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: 4, height: 4,
              left: `${15 + i * 10}%`,
              background: `radial-gradient(circle, ${risk.color}AA, transparent)`,
            }}
            animate={{ y: [0, -200], opacity: [0, 0.8, 0] }}
            transition={{ duration: 2 + Math.random(), repeat: Infinity, delay: i * 0.4, ease: "easeOut" }}
          />
        ))}

        {/* Character */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedSubject}
            className="relative z-10"
            style={{ width: 220, height: 340 }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: isExtreme ? [-2, 2, -2] : [0, -6, 0],
              x: isExtreme ? [-2, 2, -1, 2, -2] : 0,
            }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{
              opacity: { duration: 0.3 },
              scale: { duration: 0.3 },
              y: { duration: isExtreme ? 0.3 : 2.5, repeat: Infinity, ease: "easeInOut" },
              x: isExtreme ? { duration: 0.15, repeat: Infinity } : {},
            }}
          >
            <Char />

            {/* Sweat drops */}
            {Array.from({ length: sweatDrops }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full"
                style={{
                  width: 5, height: 8,
                  left: `${20 + i * 12}%`,
                  top: "20%",
                  background: "linear-gradient(to bottom, #7FEFFF, #00B4CC)",
                  boxShadow: "0 0 4px rgba(0,229,255,0.6)",
                }}
                animate={{ y: [0, 80], opacity: [0.9, 0], scaleY: [1, 0.6] }}
                transition={{ duration: 1.0, repeat: Infinity, delay: i * 0.22, ease: "easeIn" }}
              />
            ))}

            {/* Water pouring - construction worker at extreme heat */}
            {selectedSubject === 0 && temperature > 40 && (
              <div className="absolute" style={{ top: "8%", right: "10%" }}>
                {Array.from({ length: 4 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute rounded-full"
                    style={{ width: 3, height: 8, left: i * 4, background: "rgba(0,180,255,0.7)" }}
                    animate={{ y: [0, 35], opacity: [0.8, 0] }}
                    transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.12 }}
                  />
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Subject name badge */}
        <div
          className="absolute top-3 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-sm font-bold"
          style={{
            background: "rgba(15,29,51,0.85)",
            border: `1px solid ${risk.color}44`,
            color: "rgba(255,255,255,0.9)",
            backdropFilter: "blur(8px)",
          }}
        >
          {subject.label}
        </div>

        {/* Heat Index overlay */}
        <div
          className="absolute bottom-3 right-3 px-3 py-2 rounded-xl text-xs font-bold"
          style={{
            background: "rgba(10,22,40,0.85)",
            border: `1px solid ${risk.color}44`,
            color: risk.color,
            backdropFilter: "blur(8px)",
          }}
        >
          HI: {heatIndex.toFixed(1)}°C
        </div>
      </div>

      {/* DOLE Protocol Box */}
      <motion.div
        key={risk.level}
        className="rounded-2xl p-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        style={{
          background: `linear-gradient(135deg, ${risk.bg}, rgba(10,22,40,0.9))`,
          border: `1px solid ${risk.color}44`,
          boxShadow: `0 0 20px ${risk.glow}44`,
        }}
      >
        <div className="flex items-start gap-3">
          <div
            className="flex-shrink-0 w-2 self-stretch rounded-full"
            style={{ background: risk.color, boxShadow: `0 0 8px ${risk.glow}` }}
          />
          <div className="flex-1">
            <div className="text-xs font-black tracking-widest uppercase mb-2" style={{ color: risk.color }}>
              DOLE Protocol — {risk.level}
            </div>
            <p className="text-sm leading-relaxed mb-3" style={{ color: "rgba(255,255,255,0.85)" }}>
              {doleText}
            </p>
            <div className="flex gap-3">
              <div
                className="flex-1 rounded-xl p-2 text-center"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
              >
                <div className="text-xs mb-1" style={{ color: "rgba(255,255,255,0.4)" }}>WORK</div>
                <div className="font-black text-base" style={{ color: risk.level === "EXTREME DANGER" ? "#FF0033" : "white" }}>
                  {risk.work}
                </div>
              </div>
              <div
                className="flex-1 rounded-xl p-2 text-center"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
              >
                <div className="text-xs mb-1" style={{ color: "rgba(255,255,255,0.4)" }}>REST</div>
                <div className="font-black text-base" style={{ color: risk.textColor }}>
                  {risk.rest}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
