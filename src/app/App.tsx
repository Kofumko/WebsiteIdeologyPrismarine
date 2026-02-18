import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Pickaxe,
  Shield,
  Users,
  Trophy,
  Flag,
  Copy,
  Check,
  Star,
  Zap
} from 'lucide-react';


export default function App() {
  const [copied, setCopied] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [activeSection, setActiveSection] = useState(0);
  const serverIP = "IDEOLOGYprismarine.aternos.me";

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSection((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(serverIP).catch(() => {
      const textarea = document.createElement('textarea');
      textarea.value = serverIP;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    });
    setCopied(true);
    setShowToast(true);
    setTimeout(() => {
      setCopied(false);
      setShowToast(false);
    }, 2000);
  };

  const features = [
    {
      icon: <Pickaxe className="w-12 h-12" />,
      title: "OCEAN KINGDOM",
      subtitle: "Membangun Peradaban",
      description: "Arsitektur Prismarine megah di kedalaman samudra"
    },
    {
      icon: <Trophy className="w-12 h-12" />,
      title: "CUSTOM RANKS",
      subtitle: "Sistem Penghargaan",
      description: "Raih kejayaan dengan sistem ranking unik"
    },
    {
      icon: <Flag className="w-12 h-12" />,
      title: "EPIC EVENTS",
      subtitle: "Pertarungan Legendaris",
      description: "Event mingguan dengan hadiah yang menggiurkan"
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "KOMUNITAS SOLID",
      subtitle: "Persatuan Pemain",
      description: "Komunitas aktif dan saling mendukung"
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: "ANTI-GRIEF",
      subtitle: "Proteksi Maksimal",
      description: "Sistem keamanan canggih untuk build Anda"
    },
    {
      icon: <Zap className="w-12 h-12" />,
      title: "CUSTOM PLUGINS",
      subtitle: "Fitur Eksklusif",
      description: "Plugin unik yang tidak ada di server lain"
    }
  ];

  const rules = [
    "DILARANG MENGGUNAKAN CHEAT ATAU HACK",
    "HORMATI SESAMA PEMAIN - NO TOXIC",
    "DILARANG GRIEFING ATAU MERUSAK BUILD",
    "GUNAKAN BAHASA YANG SOPAN DI CHAT",
    "DILARANG SPAM ATAU IKLAN SERVER LAIN",
    "IKUTI ARAHAN STAFF DAN MODERATOR",
    "LAPORKAN BUG YANG DITEMUKAN",
    "JAGA SPORTIVITAS DAN FAIR PLAY"
  ];

  const staff = [
    {
      name: "ELMCQ",
      username: "ELMCQ",
      role: "Owner",
      rankIcon: "👑",
      status: "online" as const,
      description: "Pendiri dan pemimpin utama server Ideology Prismarine.",
      initials: "EL",
      avatarBg: "from-yellow-700 to-yellow-900",
      badgeColor: "bg-yellow-600 text-black",
      glowColor: "rgba(202,138,4,0.5)",
      borderColor: "#ca8a04",
    },
    {
      name: "PRISMARINE",
      username: "PRISMARINE",
      role: "Admin",
      rankIcon: "⚔️",
      status: "online" as const,
      description: "Mengelola operasional server dan menjaga stabilitas komunitas.",
      initials: "PR",
      avatarBg: "from-red-700 to-red-900",
      badgeColor: "bg-red-700 text-white",
      glowColor: "rgba(185,28,28,0.5)",
      borderColor: "#b91c1c",
    },
    {
      name: "GUARDIAN",
      username: "GUARDIAN",
      role: "Admin",
      rankIcon: "⚔️",
      status: "offline" as const,
      description: "Bertanggung jawab atas keamanan dan anti-cheat server.",
      initials: "GU",
      avatarBg: "from-red-800 to-red-950",
      badgeColor: "bg-red-700 text-white",
      glowColor: "rgba(185,28,28,0.5)",
      borderColor: "#b91c1c",
    },
    {
      name: "AQUA",
      username: "AQUA",
      role: "Moderator",
      rankIcon: "🛡️",
      status: "online" as const,
      description: "Menjaga ketertiban chat dan membantu pemain baru.",
      initials: "AQ",
      avatarBg: "from-slate-600 to-slate-800",
      badgeColor: "bg-slate-500 text-white",
      glowColor: "rgba(100,116,139,0.4)",
      borderColor: "#64748b",
    },
    {
      name: "CORAL",
      username: "CORAL",
      role: "Moderator",
      rankIcon: "🛡️",
      status: "offline" as const,
      description: "Mengawasi event dan memastikan fair play di setiap sesi.",
      initials: "CO",
      avatarBg: "from-slate-600 to-slate-800",
      badgeColor: "bg-slate-500 text-white",
      glowColor: "rgba(100,116,139,0.4)",
      borderColor: "#64748b",
    },
    {
      name: "TIDE",
      username: "TIDE",
      role: "Moderator",
      rankIcon: "🛡️",
      status: "online" as const,
      description: "Spesialis build dan membantu pemain mengembangkan kreasi.",
      initials: "TI",
      avatarBg: "from-slate-600 to-slate-800",
      badgeColor: "bg-slate-500 text-white",
      glowColor: "rgba(100,116,139,0.4)",
      borderColor: "#64748b",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* CSS-only dark red gradient background — no canvas, no JS */}

      {/* Grain Texture Overlay */}
      <div
        className="fixed inset-0 z-0 opacity-[0.15] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Geometric Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Diagonal Stripes */}
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            transparent,
            transparent 100px,
            rgba(139, 0, 0, 0.05) 100px,
            rgba(139, 0, 0, 0.05) 200px
          )`
        }} />

        {/* Corner Stars */}
        <Star className="absolute top-10 left-10 w-16 h-16 text-yellow-600 opacity-20" fill="currentColor" />
        <Star className="absolute top-10 right-10 w-16 h-16 text-yellow-600 opacity-20" fill="currentColor" />
        <Star className="absolute bottom-10 left-10 w-16 h-16 text-yellow-600 opacity-20" fill="currentColor" />
        <Star className="absolute bottom-10 right-10 w-16 h-16 text-yellow-600 opacity-20" fill="currentColor" />

        {/* Red Geometric Shapes */}
        <div className="absolute top-1/4 left-0 w-64 h-64 bg-red-900/10 rotate-45 transform -translate-x-32" />
        <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-red-900/10 rotate-45 transform translate-x-32" />
      </div>

      <div className="relative z-10">
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-red-900 via-red-800 to-red-900 border-y-4 border-yellow-600 py-2">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Star className="w-6 h-6 text-yellow-400" fill="currentColor" />
                <span className="text-yellow-400 font-bold tracking-widest text-sm" style={{ fontFamily: 'Russo One, sans-serif' }}>
                  IDEOLOGY PRISMARINE
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-yellow-400 font-bold tracking-widest text-sm" style={{ fontFamily: 'Russo One, sans-serif' }}>
                  SERVER MINECRAFT
                </span>
                <Star className="w-6 h-6 text-yellow-400" fill="currentColor" />
              </div>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <section className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-20 relative">
          {/* Background Red Panel */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full max-w-6xl h-full bg-gradient-to-b from-red-900/20 via-red-800/10 to-transparent" />
          </div>

          <div
            className="text-center space-y-8 relative z-10"
          >
            {/* Main Title */}
            <div className="space-y-4">
              {/* H1: EL MCQ — word-level fade+slide, no blur */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative inline-block"
              >
                <div className="absolute -inset-4 bg-red-900/30 transform -skew-y-2" />
                <h1
                  className="relative text-6xl sm:text-7xl lg:text-9xl font-black tracking-tighter text-yellow-400"
                  style={{
                    fontFamily: 'Bebas Neue, sans-serif',
                    textShadow: '4px 4px 0px rgba(139,0,0,1), 8px 8px 0px rgba(0,0,0,0.8), 0 0 30px rgba(139,0,0,0.5)',
                  }}
                >
                  EL MCQ
                </h1>
              </motion.div>

              {/* Divider line */}
              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="h-2 bg-gradient-to-r from-transparent via-yellow-600 to-transparent"
              />

              {/* H2: word-by-word fade+slide, no blur */}
              <motion.h2
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.55 } },
                }}
                className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-wider text-red-100"
                style={{ fontFamily: 'Oswald, sans-serif' }}
              >
                {'IDEOLOGY PRISMARINE'.split(' ').map((word, i) => (
                  <motion.span
                    key={i}
                    variants={{
                      hidden: { opacity: 0, y: 14 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                      },
                    }}
                    style={{ display: 'inline-block', marginRight: '0.35em' }}
                  >
                    {word}
                  </motion.span>
                ))}
              </motion.h2>

              {/* Star divider */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9, duration: 0.5 }}
                className="flex items-center justify-center gap-4"
              >
                <div className="h-px w-20 bg-yellow-600" />
                <Star className="w-6 h-6 text-yellow-600" fill="currentColor" />
                <div className="h-px w-20 bg-yellow-600" />
              </motion.div>
            </div>

            {/* Subtitle — simple fade+slide */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="text-xl sm:text-2xl text-amber-100 max-w-3xl mx-auto leading-relaxed uppercase tracking-wide"
              style={{ fontFamily: 'Oswald, sans-serif' }}
            >
              Bergabunglah dengan Peradaban Ocean Kingdom
              <br />
              Bangun Kejayaan Bersama
            </motion.p>

            {/* Server IP Box + CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mt-12 flex flex-col items-center gap-5"
            >
              {/* IP Box */}
              <div
                style={{
                  background: '#0d0d0d',
                  border: '1.5px solid rgba(255,26,26,0.35)',
                  borderRadius: '12px',
                  boxShadow: '0 4px 24px rgba(255,26,26,0.12), 0 2px 8px rgba(0,0,0,0.6)',
                  padding: '10px 10px 10px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  maxWidth: '100%',
                  width: 'fit-content',
                }}
              >
                {/* Live dot */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
                  <div style={{
                    width: '8px', height: '8px', borderRadius: '50%',
                    background: '#22c55e',
                    boxShadow: '0 0 6px rgba(34,197,94,0.9)',
                    animation: 'pulse 2s ease-in-out infinite',
                    flexShrink: 0,
                  }} />
                  <span
                    style={{
                      fontFamily: 'Bebas Neue, sans-serif',
                      fontSize: 'clamp(1.1rem, 3vw, 1.6rem)',
                      fontWeight: 900,
                      color: '#f5f5f5',
                      letterSpacing: '0.04em',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {serverIP}
                  </span>
                </div>

                {/* COPY IP button */}
                <button
                  onClick={copyToClipboard}
                  style={{
                    background: copied ? '#16a34a' : '#ff1a1a',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '10px 20px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    transition: 'transform 0.3s ease, background 0.3s ease, box-shadow 0.3s ease',
                    boxShadow: copied
                      ? '0 0 12px rgba(22,163,74,0.5)'
                      : '0 0 12px rgba(255,26,26,0.4)',
                    flexShrink: 0,
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1.05)';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)';
                  }}
                  onMouseDown={e => {
                    (e.currentTarget as HTMLButtonElement).style.transform = 'scale(0.96)';
                  }}
                  onMouseUp={e => {
                    (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1.05)';
                  }}
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-white" />
                  ) : (
                    <Copy className="w-4 h-4 text-white" />
                  )}
                  <span
                    style={{
                      fontFamily: 'Bebas Neue, sans-serif',
                      fontSize: '1rem',
                      fontWeight: 900,
                      color: '#fff',
                      letterSpacing: '0.1em',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {copied ? 'TERSALIN!' : 'COPY IP'}
                  </span>
                </button>
              </div>

              {/* Discord CTA */}
              <a
                href="https://discord.gg/HESEVkaGcZ"
                target="_blank"
                rel="noopener noreferrer"
                className="relative group transition-transform duration-300 hover:scale-[1.03] active:scale-95"
              >
                <div className="relative bg-black border-4 border-red-800 px-10 py-5 transition-all duration-300 hover:border-yellow-600 hover:shadow-[0_0_18px_rgba(139,0,0,0.4)]">
                  <span className="text-2xl font-black text-red-100 tracking-wider transition-colors duration-300 group-hover:text-yellow-400" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                    JOIN DISCORD
                  </span>
                </div>
              </a>
            </motion.div>
          </div>

          {/* Bottom Banner */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1.7, duration: 0.8 }}
            className="absolute bottom-10 left-0 right-0"
          >
            <div className="h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent" />
          </motion.div>
        </section>

        {/* Lore Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-black via-red-950/20 to-black" />

          <div className="max-w-5xl mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <div className="inline-block relative">
                <div className="absolute -inset-8 bg-red-900/20 transform skew-y-2" />
                <h2
                  className="relative text-5xl sm:text-6xl lg:text-7xl font-black text-yellow-400 tracking-tighter"
                  style={{
                    fontFamily: 'Bebas Neue, sans-serif',
                    textShadow: '3px 3px 0px rgba(139, 0, 0, 1), 6px 6px 0px rgba(0, 0, 0, 0.8)'
                  }}
                >
                  IDEOLOGY PRISMARINE
                </h2>
              </div>
              <div className="h-1 w-32 bg-yellow-600 mx-auto mt-6" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="relative"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-red-900/50 to-black/50 border-l-8 border-yellow-600" />
              <div className="relative bg-black/80 border-4 border-red-900 p-8 sm:p-12">
                <div className="space-y-6 text-amber-100 text-lg sm:text-xl leading-relaxed" style={{ fontFamily: 'Oswald, sans-serif' }}>
                  <p className="uppercase tracking-wide">
                    Di kedalaman samudra yang tak terjamah, berdiri megah peradaban kuno yang dibangun
                    dari kristal Prismarine yang bercahaya. Peradaban ini dahulu dikuasai oleh
                    para Ocean Guardian yang bijaksana, menjaga keseimbangan antara daratan dan lautan.
                  </p>
                  <div className="h-px bg-gradient-to-r from-transparent via-yellow-600 to-transparent" />
                  <p className="uppercase tracking-wide">
                    Sebuah prophecy kuno telah terpenuhi: <span className="text-yellow-400 font-bold">
                      "Ketika cahaya Prismarine meredup, para pejuang baru akan bangkit untuk
                      mengembalikan kejayaan kerajaan"</span>. Takdir memanggil para petualang pemberani
                    untuk membangun kembali peradaban yang hilang.
                  </p>
                  <div className="flex items-center justify-center gap-4 pt-6">
                    <Star className="w-8 h-8 text-yellow-600" fill="currentColor" />
                    <p className="text-yellow-400 font-black text-2xl tracking-wider" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                      APAKAH KAMU SALAH SATUNYA?
                    </p>
                    <Star className="w-8 h-8 text-yellow-600" fill="currentColor" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 relative bg-gradient-to-b from-black to-red-950/30">
          <div className="max-w-7xl mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-center mb-16"
            >
              <div className="inline-block relative">
                <div className="absolute -inset-8 bg-red-900/20 transform -skew-y-2" />
                <h2
                  className="relative text-5xl sm:text-6xl lg:text-7xl font-black text-yellow-400 tracking-tighter"
                  style={{
                    fontFamily: 'Bebas Neue, sans-serif',
                    textShadow: '3px 3px 0px rgba(139, 0, 0, 1), 6px 6px 0px rgba(0, 0, 0, 0.8)'
                  }}
                >
                  FITUR SERVER
                </h2>
              </div>
              <p className="text-amber-100 text-xl mt-6 uppercase tracking-widest" style={{ fontFamily: 'Oswald, sans-serif' }}>
                Pengalaman Bermain Terbaik
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{
                    opacity: 0,
                    y: 30,
                    scale: 0.95,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    delay: index * 0.08,
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative group"
                >
                  {/* Red glow reveal layer — fades in with the card */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 + 0.15, duration: 0.5 }}
                    className="absolute -inset-2 rounded-sm pointer-events-none"
                    style={{
                      boxShadow: '0 0 24px 4px rgba(139,0,0,0.35)',
                    }}
                  />
                  <div className="absolute -inset-1 bg-gradient-to-br from-red-900 to-black border-l-4 border-yellow-600 opacity-50 group-hover:opacity-100 transition" />
                  <div className="relative bg-black border-4 border-red-900 p-6 h-full group-hover:border-yellow-600 transition-colors">
                    <div className="text-yellow-600 mb-4 group-hover:text-yellow-400 transition-colors">
                      {feature.icon}
                    </div>
                    <h3
                      className="text-2xl font-black text-yellow-400 mb-2 tracking-tight"
                      style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                    >
                      {feature.title}
                    </h3>
                    <p className="text-red-400 text-sm mb-3 uppercase tracking-wider font-bold" style={{ fontFamily: 'Oswald, sans-serif' }}>
                      {feature.subtitle}
                    </p>
                    <div className="h-px bg-gradient-to-r from-yellow-600 to-transparent mb-3" />
                    <p className="text-amber-100 uppercase text-sm leading-relaxed" style={{ fontFamily: 'Oswald, sans-serif' }}>
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Rules Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-red-950/30 via-black to-black" />

          <div className="max-w-5xl mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-center mb-16"
            >
              <div className="inline-block relative">
                <div className="absolute -inset-8 bg-red-900/20 transform skew-y-2" />
                <h2
                  className="relative text-5xl sm:text-6xl lg:text-7xl font-black text-yellow-400 tracking-tighter"
                  style={{
                    fontFamily: 'Bebas Neue, sans-serif',
                    textShadow: '3px 3px 0px rgba(139, 0, 0, 1), 6px 6px 0px rgba(0, 0, 0, 0.8)'
                  }}
                >
                  ATURAN SERVER
                </h2>
              </div>
              <p className="text-amber-100 text-xl mt-6 uppercase tracking-widest" style={{ fontFamily: 'Oswald, sans-serif' }}>
                Patuhi Untuk Pengalaman Terbaik
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
              style={{
                filter: 'drop-shadow(0 0 18px rgba(139,0,0,0.3))',
              }}
            >
              <div className="absolute -inset-1 bg-red-900/30 border-l-8 border-yellow-600" />
              <div className="relative bg-black/90 border-4 border-red-900 p-8 sm:p-12">
                <div className="space-y-4">
                  {rules.map((rule, index) => (
                    <motion.div
                      key={index}
                      initial={{ x: -30, opacity: 0, scale: 0.97 }}
                      whileInView={{ x: 0, opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: index * 0.07,
                        duration: 0.5,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="flex items-start gap-4 group"
                    >
                      <div className="flex-shrink-0 w-12 h-12 bg-red-900 border-2 border-yellow-600 flex items-center justify-center group-hover:bg-yellow-600 transition-colors">
                        <span className="text-yellow-400 font-black text-xl group-hover:text-black transition-colors" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                          {index + 1}
                        </span>
                      </div>
                      <div className="flex-1 pt-2">
                        <p className="text-amber-100 text-lg tracking-wide uppercase font-semibold" style={{ fontFamily: 'Oswald, sans-serif' }}>
                          {rule}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Staff Section */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          {/* Background */}
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(180deg, #0a0000 0%, #110000 40%, #0d0000 100%)' }}
          />
          {/* Subtle grid texture */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: `linear-gradient(rgba(139,0,0,0.8) 1px, transparent 1px),
                linear-gradient(90deg, rgba(139,0,0,0.8) 1px, transparent 1px)`,
              backgroundSize: '60px 60px',
            }}
          />

          {/* Gold top border line */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-600 to-transparent" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-[2px] bg-yellow-600" />

          <div className="max-w-7xl mx-auto relative z-10">
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-center mb-16"
            >
              <div className="inline-block relative">
                <div className="absolute -inset-8 bg-red-900/10 transform -skew-y-1" />
                <h2
                  className="relative text-5xl sm:text-6xl lg:text-7xl font-black text-yellow-400 tracking-tighter"
                  style={{
                    fontFamily: 'Bebas Neue, sans-serif',
                    textShadow: '3px 3px 0px rgba(139,0,0,1), 6px 6px 0px rgba(0,0,0,0.8)',
                  }}
                >
                  OUR STAFF
                </h2>
              </div>
              <div className="flex items-center justify-center gap-3 mt-6">
                <div className="h-px w-16 bg-gradient-to-r from-transparent to-yellow-600" />
                <Star className="w-5 h-5 text-yellow-600" fill="currentColor" />
                <div className="h-px w-16 bg-gradient-to-l from-transparent to-yellow-600" />
              </div>
              <p
                className="text-amber-100/70 text-lg mt-4 uppercase tracking-widest"
                style={{ fontFamily: 'Oswald, sans-serif' }}
              >
                Tim Dedikasi Di Balik Server
              </p>
            </motion.div>

            {/* Staff Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {staff.map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    delay: index * 0.09,
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative group cursor-default transition-transform duration-300 hover:scale-[1.03]"
                >
                  {/* Hover glow */}
                  <div
                    className="absolute -inset-2 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{ background: `radial-gradient(ellipse, ${member.glowColor} 0%, transparent 70%)` }}
                  />

                  {/* Card */}
                  <div
                    className="relative h-full border border-red-900/60 group-hover:border-yellow-600/60 transition-colors duration-300"
                    style={{
                      background: 'linear-gradient(145deg, #1a0505 0%, #0d0000 100%)',
                      boxShadow: '0 4px 24px rgba(0,0,0,0.6)',
                    }}
                  >
                    {/* Top accent line */}
                    <div
                      className="h-[2px] w-full opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ background: `linear-gradient(90deg, transparent, ${member.glowColor}, transparent)` }}
                    />

                    <div className="p-8 flex flex-col items-center text-center gap-5">
                      {/* Circle Avatar */}
                      <div className="relative" style={{ display: 'inline-block' }}>
                        {/* Circle with initials */}
                        <div
                          style={{
                            width: '110px',
                            height: '110px',
                            borderRadius: '50%',
                            background: 'linear-gradient(135deg, #1a0505 0%, #0d0000 100%)',
                            border: `2px solid ${member.borderColor}`,
                            boxShadow: `0 4px 16px rgba(0,0,0,0.5), 0 0 12px ${member.glowColor}`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <span
                            style={{
                              fontFamily: 'Bebas Neue, sans-serif',
                              fontSize: '2.2rem',
                              fontWeight: 900,
                              color: member.borderColor,
                              letterSpacing: '0.05em',
                              lineHeight: 1,
                            }}
                          >
                            {member.initials}
                          </span>
                        </div>

                        {/* Rank badge — top-right corner */}
                        <div
                          className="absolute -top-2 -right-2 w-7 h-7 flex items-center justify-center text-sm"
                          style={{
                            background: '#0d0000',
                            border: `2px solid ${member.borderColor}`,
                            boxShadow: `0 0 6px ${member.glowColor}`,
                            lineHeight: 1,
                          }}
                          title={member.role}
                        >
                          {member.rankIcon}
                        </div>

                        {/* Status dot — bottom-left corner */}
                        <div
                          className="absolute -bottom-1 -left-1 w-4 h-4 flex items-center justify-center"
                          style={{
                            background: '#0d0000',
                            border: '2px solid #0d0000',
                            borderRadius: '50%',
                          }}
                          title={member.status === 'online' ? 'Online' : 'Offline'}
                        >
                          <div
                            style={{
                              width: '8px',
                              height: '8px',
                              borderRadius: '50%',
                              background: member.status === 'online' ? '#22c55e' : '#6b7280',
                              boxShadow: member.status === 'online' ? '0 0 6px rgba(34,197,94,0.8)' : 'none',
                              animation: member.status === 'online' ? 'pulse 2s ease-in-out infinite' : 'none',
                            }}
                          />
                        </div>

                        {/* Role badge — below avatar */}
                        <span
                          className={`absolute -bottom-4 left-1/2 -translate-x-1/2 px-3 py-0.5 text-xs font-black tracking-widest uppercase rounded-sm ${member.badgeColor}`}
                          style={{ fontFamily: 'Oswald, sans-serif', whiteSpace: 'nowrap' }}
                        >
                          {member.role}
                        </span>
                      </div>

                      {/* Name */}
                      <h3
                        className="text-2xl font-black text-yellow-400 tracking-wider mt-2 group-hover:text-yellow-300 transition-colors duration-300"
                        style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                      >
                        {member.name}
                      </h3>

                      {/* Divider */}
                      <div className="h-px w-12 bg-gradient-to-r from-transparent via-yellow-600/50 to-transparent" />

                      {/* Description */}
                      <p
                        className="text-amber-100/60 text-sm leading-relaxed uppercase tracking-wide group-hover:text-amber-100/80 transition-colors duration-300"
                        style={{ fontFamily: 'Oswald, sans-serif' }}
                      >
                        {member.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Discord CTA Section */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          {/* Dark Red Gradient Background */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(135deg, #1a0000 0%, #3d0000 30%, #6b0000 55%, #3d0000 80%, #1a0000 100%)'
            }}
          />

          {/* Industrial diagonal stripes overlay */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `repeating-linear-gradient(
                -55deg,
                transparent,
                transparent 20px,
                rgba(255,255,255,0.05) 20px,
                rgba(255,255,255,0.05) 40px
              )`
            }}
          />

          {/* Glow orbs */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full opacity-20 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse, rgba(114,137,218,0.6) 0%, transparent 70%)' }}
          />

          {/* Corner decorations */}
          <div className="absolute top-0 left-0 w-32 h-1 bg-gradient-to-r from-yellow-600 to-transparent" />
          <div className="absolute top-0 left-0 w-1 h-32 bg-gradient-to-b from-yellow-600 to-transparent" />
          <div className="absolute bottom-0 right-0 w-32 h-1 bg-gradient-to-l from-yellow-600 to-transparent" />
          <div className="absolute bottom-0 right-0 w-1 h-32 bg-gradient-to-t from-yellow-600 to-transparent" />

          <div className="max-w-4xl mx-auto relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              {/* Discord Icon */}
              <motion.div
                initial={{ scale: 0, rotate: -20 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2, type: 'spring', stiffness: 200 }}
                className="flex justify-center"
              >
                <div className="relative">
                  <div className="absolute -inset-4 rounded-full opacity-40 blur-xl"
                    style={{ background: 'radial-gradient(circle, rgba(114,137,218,0.8) 0%, transparent 70%)' }}
                  />
                  <svg
                    className="relative w-24 h-24"
                    viewBox="0 0 71 55"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M60.1045 4.8978C55.5792 2.8214 50.7265 1.2916 45.6527 0.41542C45.5603 0.39851 45.468 0.44077 45.4204 0.52529C44.7963 1.6353 44.105 3.0834 43.6209 4.2216C38.1637 3.4046 32.7345 3.4046 27.3892 4.2216C26.905 3.0581 26.1886 1.6353 25.5617 0.52529C25.5141 0.44359 25.4218 0.40133 25.3294 0.41542C20.2584 1.2888 15.4057 2.8186 10.8776 4.8978C10.8384 4.9147 10.8048 4.9429 10.7825 4.9795C1.57795 18.7309 -0.943561 32.1443 0.293408 45.3914C0.299005 45.4562 0.335386 45.5182 0.385761 45.5576C6.45866 50.0174 12.3413 52.7249 18.1147 54.5195C18.2071 54.5477 18.305 54.5139 18.3638 54.4378C19.7295 52.5728 20.9469 50.6063 21.9907 48.5383C22.0523 48.4172 21.9935 48.2735 21.8676 48.2256C19.9366 47.4931 18.0979 46.6 16.3292 45.5858C16.1893 45.5041 16.1781 45.304 16.3068 45.2082C16.679 44.9293 17.0513 44.6391 17.4067 44.3461C17.471 44.2926 17.5606 44.2813 17.6362 44.3151C29.2558 49.6202 41.8354 49.6202 53.3179 44.3151C53.3935 44.2785 53.4831 44.2898 53.5502 44.3433C53.9057 44.6363 54.2779 44.9293 54.6529 45.2082C54.7816 45.304 54.7732 45.5041 54.6333 45.5858C52.8646 46.6197 51.0259 47.4931 49.0921 48.2228C48.9662 48.2707 48.9102 48.4172 48.9718 48.5383C50.038 50.6034 51.2554 52.5699 52.5959 54.435C52.6519 54.5139 52.7526 54.5477 52.845 54.5195C58.6464 52.7249 64.529 50.0174 70.6019 45.5576C70.6551 45.5182 70.6887 45.459 70.6943 45.3942C72.1747 30.0791 68.2147 16.7757 60.1968 4.9823C60.1772 4.9429 60.1437 4.9147 60.1045 4.8978ZM23.7259 37.3253C20.2276 37.3253 17.3451 34.1136 17.3451 30.1693C17.3451 26.225 20.1717 23.0133 23.7259 23.0133C27.308 23.0133 30.1626 26.2532 30.1066 30.1693C30.1066 34.1136 27.28 37.3253 23.7259 37.3253ZM47.3178 37.3253C43.8196 37.3253 40.9371 34.1136 40.9371 30.1693C40.9371 26.225 43.7636 23.0133 47.3178 23.0133C50.9 23.0133 53.7545 26.2532 53.6986 30.1693C53.6986 34.1136 50.9 37.3253 47.3178 37.3253Z"
                      fill="#7289DA"
                    />
                  </svg>
                </div>
              </motion.div>

              {/* Title */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.7 }}
                className="relative inline-block"
              >
                <div className="absolute -inset-6 bg-black/30 transform -skew-y-1" />
                <h2
                  className="relative text-5xl sm:text-6xl lg:text-8xl font-black tracking-tighter"
                  style={{
                    fontFamily: 'Bebas Neue, sans-serif',
                    color: '#7289DA',
                    textShadow: '4px 4px 0px rgba(0,0,0,0.8), 0 0 40px rgba(114,137,218,0.4)'
                  }}
                >
                  JOIN US ON DISCORD
                </h2>
              </motion.div>

              {/* Divider */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="flex items-center justify-center gap-4"
              >
                <div className="h-px w-24 bg-gradient-to-r from-transparent to-yellow-600" />
                <div className="w-3 h-3 bg-yellow-600 rotate-45" />
                <div className="h-px w-24 bg-gradient-to-l from-transparent to-yellow-600" />
              </motion.div>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.7 }}
                className="text-xl sm:text-2xl text-amber-100 max-w-2xl mx-auto leading-relaxed uppercase tracking-wide"
                style={{ fontFamily: 'Oswald, sans-serif' }}
              >
                Bergabunglah dengan komunitas kami di Discord — dapatkan info event terbaru, koordinasi tim, dan dukungan langsung dari staff!
              </motion.p>

              {/* Discord Button */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="flex justify-center pt-4"
              >
                <motion.a
                  whileHover={{ scale: 1.07 }}
                  whileTap={{ scale: 0.95 }}
                  href="https://discord.gg/elmcq"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative group"
                >
                  {/* Glow effect */}
                  <div
                    className="absolute -inset-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl rounded-sm"
                    style={{ background: 'linear-gradient(135deg, rgba(114,137,218,0.8), rgba(90,100,200,0.6))' }}
                  />
                  <div
                    className="absolute -inset-1 opacity-50 group-hover:opacity-80 transition-opacity duration-300 blur-sm"
                    style={{ background: 'linear-gradient(135deg, rgba(114,137,218,0.6), rgba(90,100,200,0.4))' }}
                  />
                  {/* Button body */}
                  <div
                    className="relative border-4 px-12 py-6 flex items-center gap-4 transition-all duration-300"
                    style={{
                      backgroundColor: '#23272A',
                      borderColor: '#7289DA',
                    }}
                  >
                    {/* Discord icon small */}
                    <svg
                      className="w-8 h-8 flex-shrink-0 transition-transform duration-300 group-hover:rotate-12"
                      viewBox="0 0 71 55"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M60.1045 4.8978C55.5792 2.8214 50.7265 1.2916 45.6527 0.41542C45.5603 0.39851 45.468 0.44077 45.4204 0.52529C44.7963 1.6353 44.105 3.0834 43.6209 4.2216C38.1637 3.4046 32.7345 3.4046 27.3892 4.2216C26.905 3.0581 26.1886 1.6353 25.5617 0.52529C25.5141 0.44359 25.4218 0.40133 25.3294 0.41542C20.2584 1.2888 15.4057 2.8186 10.8776 4.8978C10.8384 4.9147 10.8048 4.9429 10.7825 4.9795C1.57795 18.7309 -0.943561 32.1443 0.293408 45.3914C0.299005 45.4562 0.335386 45.5182 0.385761 45.5576C6.45866 50.0174 12.3413 52.7249 18.1147 54.5195C18.2071 54.5477 18.305 54.5139 18.3638 54.4378C19.7295 52.5728 20.9469 50.6063 21.9907 48.5383C22.0523 48.4172 21.9935 48.2735 21.8676 48.2256C19.9366 47.4931 18.0979 46.6 16.3292 45.5858C16.1893 45.5041 16.1781 45.304 16.3068 45.2082C16.679 44.9293 17.0513 44.6391 17.4067 44.3461C17.471 44.2926 17.5606 44.2813 17.6362 44.3151C29.2558 49.6202 41.8354 49.6202 53.3179 44.3151C53.3935 44.2785 53.4831 44.2898 53.5502 44.3433C53.9057 44.6363 54.2779 44.9293 54.6529 45.2082C54.7816 45.304 54.7732 45.5041 54.6333 45.5858C52.8646 46.6197 51.0259 47.4931 49.0921 48.2228C48.9662 48.2707 48.9102 48.4172 48.9718 48.5383C50.038 50.6034 51.2554 52.5699 52.5959 54.435C52.6519 54.5139 52.7526 54.5477 52.845 54.5195C58.6464 52.7249 64.529 50.0174 70.6019 45.5576C70.6551 45.5182 70.6887 45.459 70.6943 45.3942C72.1747 30.0791 68.2147 16.7757 60.1968 4.9823C60.1772 4.9429 60.1437 4.9147 60.1045 4.8978ZM23.7259 37.3253C20.2276 37.3253 17.3451 34.1136 17.3451 30.1693C17.3451 26.225 20.1717 23.0133 23.7259 23.0133C27.308 23.0133 30.1626 26.2532 30.1066 30.1693C30.1066 34.1136 27.28 37.3253 23.7259 37.3253ZM47.3178 37.3253C43.8196 37.3253 40.9371 34.1136 40.9371 30.1693C40.9371 26.225 43.7636 23.0133 47.3178 23.0133C50.9 23.0133 53.7545 26.2532 53.6986 30.1693C53.6986 34.1136 50.9 37.3253 47.3178 37.3253Z"
                        fill="#7289DA"
                      />
                    </svg>
                    <span
                      className="text-3xl font-black tracking-wider transition-colors duration-300"
                      style={{
                        fontFamily: 'Bebas Neue, sans-serif',
                        color: '#7289DA',
                      }}
                    >
                      GABUNG DISCORD SEKARANG
                    </span>
                  </div>
                </motion.a>
              </motion.div>

              {/* Bottom tag */}
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1.0 }}
                className="text-red-400 text-sm uppercase tracking-widest"
                style={{ fontFamily: 'Oswald, sans-serif' }}
              >
                ★ Komunitas Aktif 24/7 ★
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 relative bg-gradient-to-b from-black to-red-950">
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%238B0000' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
            }}
          />

          <div className="max-w-4xl mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-2 bg-gradient-to-r from-red-900 to-yellow-900 opacity-50 blur-xl" />
              <div className="relative bg-black border-8 border-yellow-600 p-12 text-center">
                <Star className="w-16 h-16 text-yellow-400 mx-auto mb-6" fill="currentColor" />

                <h2
                  className="text-4xl sm:text-5xl lg:text-6xl font-black text-yellow-400 mb-6 tracking-tight"
                  style={{
                    fontFamily: 'Bebas Neue, sans-serif',
                    textShadow: '2px 2px 0px rgba(139, 0, 0, 1)'
                  }}
                >
                  SIAP MEMULAI PETUALANGAN?
                </h2>

                <div className="h-1 w-32 bg-red-600 mx-auto mb-6" />

                <p className="text-amber-100 text-xl mb-10 uppercase tracking-wider" style={{ fontFamily: 'Oswald, sans-serif' }}>
                  Bergabunglah dengan ribuan pemain lain
                  <br />
                  Ciptakan legenda Anda sendiri
                </p>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={copyToClipboard}
                  className="relative group mb-8"
                >
                  <div className="absolute -inset-2 bg-gradient-to-r from-yellow-600 to-red-600 opacity-75 blur group-hover:opacity-100 transition" />
                  <div className="relative bg-red-800 border-4 border-yellow-600 px-12 py-6">
                    <span className="text-3xl font-black text-yellow-400 tracking-wider" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                      {copied ? "IP TERSALIN! 🎉" : "SALIN IP & BERGABUNG"}
                    </span>
                  </div>
                </motion.button>

                <div className="border-4 border-red-900 bg-black/50 px-8 py-4 inline-block">
                  <p className="text-yellow-400 font-black text-2xl tracking-wider" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                    {serverIP}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-black border-t-4 border-yellow-600 py-8">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <div className="flex items-center justify-center gap-4 mb-4">
              <Star className="w-6 h-6 text-yellow-600" fill="currentColor" />
              <p className="text-yellow-400 font-black tracking-widest text-xl" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                EL MCQ SERVER - IDEOLOGY PRISMARINE
              </p>
              <Star className="w-6 h-6 text-yellow-600" fill="currentColor" />
            </div>
            <p className="text-red-400 text-sm uppercase tracking-wider" style={{ fontFamily: 'Oswald, sans-serif' }}>
              © 2026 All Rights Reserved
            </p>
            <p className="text-amber-100/50 text-xs mt-2 uppercase tracking-wide" style={{ fontFamily: 'Oswald, sans-serif' }}>
              Dibangun dengan dedikasi untuk komunitas Minecraft
            </p>
          </div>
        </footer>
      </div>
      {/* Toast Notification */}
      <div
        style={{
          position: 'fixed',
          bottom: '32px',
          left: '50%',
          transform: showToast ? 'translateX(-50%) translateY(0)' : 'translateX(-50%) translateY(16px)',
          opacity: showToast ? 1 : 0,
          transition: 'opacity 0.3s ease, transform 0.3s ease',
          pointerEvents: 'none',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          background: '#111',
          border: '1px solid rgba(34,197,94,0.4)',
          borderRadius: '10px',
          padding: '12px 20px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.6), 0 0 12px rgba(34,197,94,0.2)',
          whiteSpace: 'nowrap',
        }}
      >
        <div style={{
          width: '8px', height: '8px', borderRadius: '50%',
          background: '#22c55e',
          boxShadow: '0 0 6px rgba(34,197,94,0.9)',
          flexShrink: 0,
        }} />
        <span style={{
          fontFamily: 'Bebas Neue, sans-serif',
          fontSize: '1rem',
          fontWeight: 900,
          color: '#f5f5f5',
          letterSpacing: '0.1em',
        }}>
          IP COPIED!
        </span>
      </div>
    </div>

  );
}