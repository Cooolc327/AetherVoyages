import React, { useState, useEffect } from 'react';
import { Globe, Wind, Zap, ChevronRight, Play, Star, Shield, MapPin, Rocket, User, Calendar, CreditCard, Check, LayoutGrid, MousePointer2 } from 'lucide-react';

// --- 1. Cinematic Trailer Engine 2.0 (Auto-Loop & Cross-fade) ---
const CinematicTrailer = () => {
  const [activeScene, setActiveScene] = useState(0);

  const scenes = [
    {
      text: "HUMANITY'S AWAKENING",
      sub: "1969 - The First Step",
      // Moon / Astronaut
      img: "https://images.unsplash.com/photo-1541873676-a18131494184?q=80&w=1600&auto=format&fit=crop" 
    },
    {
      text: "EXPANDING BOUNDARIES",
      sub: "2040 - Mars Colonization",
      // Red Planet Surface
      img: "https://images.unsplash.com/photo-1614728853970-c8f117de98d4?q=80&w=1600&auto=format&fit=crop" 
    },
    {
      text: "BREAKING LIGHTSPEED",
      sub: "2085 - The Warp Engine",
      // Abstract Speed/Lights
      img: "https://images.unsplash.com/photo-1464802686167-b939a6910659?q=80&w=1600&auto=format&fit=crop" 
    },
    {
      text: "A NEW HOME",
      sub: "2092 - Terra Nova Discovery",
      // Alien Landscape
      img: "https://images.unsplash.com/photo-1506443432602-ac2fcd6f54e0?q=80&w=1600&auto=format&fit=crop" 
    },
    {
      text: "WELCOME ABOARD",
      sub: "AETHER VOYAGES",
      // Futuristic City/Interior
      img: "https://images.unsplash.com/photo-1544945582-fa17a7e5925d?q=80&w=1600&auto=format&fit=crop" 
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveScene((prev) => (prev + 1) % scenes.length);
    }, 4000); // Switch every 4 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full max-w-5xl mx-auto h-[300px] md:h-[500px] bg-black border-y border-cyan-500/30 overflow-hidden group mt-12 select-none shadow-[0_0_100px_rgba(6,182,212,0.2)]">
      {/* Scene Renderer */}
      {scenes.map((scene, index) => (
        <div 
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === activeScene ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
        >
          {/* Image with Ken Burns Effect */}
          <div className="absolute inset-0 overflow-hidden">
             <img 
               src={scene.img} 
               alt={scene.text}
               className={`w-full h-full object-cover transform origin-center transition-transform duration-[10000ms] ease-linear ${index === activeScene ? 'scale-110' : 'scale-100'}`} 
             />
          </div>
          
          {/* Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
          
          {/* Text Content */}
          <div className="absolute bottom-12 left-8 md:left-16">
            <div className="overflow-hidden mb-2">
               <div className={`text-cyan-400 font-mono text-xs md:text-sm tracking-[0.3em] uppercase transform transition-transform duration-700 delay-300 ${index === activeScene ? 'translate-y-0' : 'translate-y-10'}`}>
                 {scene.sub}
               </div>
            </div>
            <div className="overflow-hidden">
              <h2 className={`text-4xl md:text-6xl font-bold text-white transform transition-transform duration-700 delay-500 ${index === activeScene ? 'translate-y-0' : 'translate-y-full'}`}>
                {scene.text}
              </h2>
            </div>
          </div>
        </div>
      ))}

      {/* Film Grain Overlay (Vintage Sci-fi Feel) */}
      <div className="absolute inset-0 opacity-20 pointer-events-none z-20 mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
      
      {/* Scanlines */}
      <div className="absolute inset-0 bg-[linear-gradient(transparent_2px,_rgba(0,0,0,0.5)_2px)] bg-[length:100%_4px] pointer-events-none z-30"></div>
      
      {/* Active Status Indicator */}
      <div className="absolute top-6 right-8 z-40 flex items-center gap-2">
        <div className="w-2 h-2 bg-red-500 rounded-full animate-ping"></div>
        <span className="text-xs font-mono text-red-500 tracking-widest">LIVE FEED</span>
      </div>
    </div>
  );
};

// --- 2. Visual Components ---

const TorusShip = () => (
  <div className="relative w-[300px] h-[300px] md:w-[500px] md:h-[500px] flex items-center justify-center perspective-1000 pointer-events-none">
    <div className="absolute w-full h-full rounded-full border-[2px] border-cyan-500/20 shadow-[0_0_50px_rgba(6,182,212,0.2)] animate-[spin_20s_linear_infinite]">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-cyan-400 rounded-full shadow-[0_0_20px_rgba(6,182,212,1)]"></div>
    </div>
    <div className="absolute w-[80%] h-[80%] rounded-full border-[1px] border-white/10 bg-white/5 backdrop-blur-sm animate-[spin_15s_linear_infinite_reverse]"></div>
    <div className="absolute w-[50%] h-[50%] rounded-full border-[4px] border-cyan-500/50 border-t-transparent animate-[spin_3s_linear_infinite]"></div>
    <div className="absolute w-16 h-16 bg-cyan-400 rounded-full blur-xl animate-pulse"></div>
  </div>
);

const NavLink = ({ children, active }) => (
  <a href="#" className={`text-xs md:text-sm tracking-widest uppercase hover:text-cyan-400 transition-colors ${active ? 'text-cyan-400 border-b border-cyan-400 pb-1' : 'text-gray-400'}`}>
    {children}
  </a>
);

const StatCard = ({ label, value, icon: Icon }) => (
  <div className="border border-white/10 bg-black/50 backdrop-blur-md p-6 hover:border-cyan-500/50 transition-all group relative overflow-hidden">
    <div className="absolute top-0 right-0 w-12 h-12 bg-cyan-500/10 rounded-bl-full -mr-6 -mt-6 transition-all group-hover:bg-cyan-500/20"></div>
    <div className="flex justify-between items-start mb-4">
      <Icon className="text-cyan-500 group-hover:scale-110 transition-transform" size={24} />
      <div className="w-2 h-2 bg-cyan-500 rounded-full opacity-50 group-hover:animate-ping"></div>
    </div>
    <div className="text-2xl md:text-3xl font-mono font-bold text-white mb-1">{value}</div>
    <div className="text-xs text-gray-500 tracking-[0.2em] uppercase">{label}</div>
  </div>
);

const DestinationCard = ({ title, dist, price, image }) => (
  <div className="relative h-96 group overflow-hidden border-r border-white/10 last:border-r-0 border-b md:border-b-0 border-white/10">
    {/* Active Animation Image Layer */}
    <div className="absolute inset-0 overflow-hidden">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700 grayscale group-hover:grayscale-0 animate-[kenburns_20s_ease-in-out_infinite_alternate]" 
      />
    </div>
    
    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
    
    <div className="absolute bottom-0 left-0 p-8 w-full">
      <div className="text-cyan-400 text-xs tracking-widest mb-2 font-mono flex items-center gap-2">
        <MapPin size={12} /> {dist}
      </div>
      <h3 className="text-3xl font-bold text-white mb-4 font-sans">{title}</h3>
      <div className="h-0 overflow-hidden group-hover:h-auto transition-all">
        <div className="flex justify-between items-center border-t border-white/20 pt-4">
          <span className="text-lg text-white font-mono">{price}</span>
          <button className="bg-cyan-500/20 hover:bg-cyan-500 text-cyan-400 hover:text-black px-4 py-2 text-xs uppercase tracking-widest border border-cyan-500 transition-all">
            Select
          </button>
        </div>
      </div>
    </div>
    
    {/* Holographic Grid Overlay on Hover */}
    <div className="absolute inset-0 bg-[linear-gradient(transparent_2px,_#06b6d4_2px)] bg-[length:100%_40px] opacity-0 group-hover:opacity-10 pointer-events-none transition-opacity duration-500"></div>
  </div>
);

const FleetCard = ({ name, classType, specs, image }) => (
  <div className="flex flex-col md:flex-row gap-8 items-center border border-white/10 p-8 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all group">
    <div className="w-full md:w-1/2 h-64 relative overflow-hidden rounded-sm border border-white/10">
      <img src={image} alt={name} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity grayscale" />
      <div className="absolute top-2 left-2 bg-black/80 px-2 py-1 text-xs text-cyan-500 font-mono border border-cyan-500/50">
        CLASS: {classType}
      </div>
    </div>
    <div className="w-full md:w-1/2 space-y-4">
      <h3 className="text-3xl font-bold">{name}</h3>
      <div className="grid grid-cols-2 gap-4 font-mono text-xs text-gray-400">
        {Object.entries(specs).map(([key, val]) => (
          <div key={key} className="border-l border-cyan-500/30 pl-3">
            <div className="uppercase tracking-wider opacity-50">{key}</div>
            <div className="text-white text-sm">{val}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// --- 3. Seat Selection Module ---

const SeatSelector = ({ onConfirm }) => {
  const [selectedSeat, setSelectedSeat] = useState(null);

  // Seat Data Mockup
  const rows = 6;
  const cols = 8;
  
  // Pricing Logic
  const getSeatTier = (r, c) => {
    if (c === 0 || c === cols - 1) return { name: 'OUTER RING (PANORAMIC)', price: 12000, color: 'bg-cyan-500' };
    if (c === 1 || c === cols - 2) return { name: 'MID DECK (BUSINESS)', price: 8000, color: 'bg-purple-500' };
    return { name: 'CORE (STANDARD)', price: 4500, color: 'bg-gray-600' };
  };

  const handleSeatClick = (r, c) => {
    // Simulate occupied seats
    if ((r + c) % 7 === 0) return; 
    setSelectedSeat({ r, c, ...getSeatTier(r, c) });
  };

  return (
    <div className="bg-zinc-900 border border-white/10 p-6 md:p-8 animate-in fade-in zoom-in duration-300">
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Left: The Seat Map */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-6">
             <h3 className="text-xl font-bold flex items-center gap-2"><LayoutGrid size={20} className="text-cyan-500"/> SEAT SELECTION</h3>
             <div className="text-xs font-mono text-gray-500">DECK 04 // UPPER</div>
          </div>

          {/* Legend */}
          <div className="flex gap-4 text-[10px] uppercase tracking-wider mb-6 justify-center">
            <div className="flex items-center gap-1"><div className="w-3 h-3 bg-gray-600 rounded-sm"></div> Core</div>
            <div className="flex items-center gap-1"><div className="w-3 h-3 bg-purple-500 rounded-sm"></div> Mid</div>
            <div className="flex items-center gap-1"><div className="w-3 h-3 bg-cyan-500 rounded-sm"></div> Outer</div>
            <div className="flex items-center gap-1"><div className="w-3 h-3 bg-red-900/50 border border-red-900 rounded-sm"></div> Taken</div>
          </div>
          
          {/* Grid */}
          <div className="flex flex-col gap-2 items-center bg-black/40 p-8 rounded-xl border border-white/5 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#06b6d4_0%,_transparent_40%)] opacity-5 pointer-events-none"></div>
            <div className="text-xs text-gray-600 font-mono mb-2">FORWARD (VIEW)</div>
            
            {Array.from({ length: rows }).map((_, r) => (
              <div key={r} className="flex gap-3">
                {Array.from({ length: cols }).map((_, c) => {
                  const tier = getSeatTier(r, c);
                  const isOccupied = (r + c) % 7 === 0; // Mock occupied
                  const isSelected = selectedSeat?.r === r && selectedSeat?.c === c;

                  return (
                    <button
                      key={`${r}-${c}`}
                      onClick={() => handleSeatClick(r, c)}
                      disabled={isOccupied}
                      className={`
                        w-6 h-8 md:w-8 md:h-10 rounded-sm transition-all duration-300 relative group
                        ${isOccupied 
                          ? 'bg-red-900/20 border border-red-900/50 cursor-not-allowed opacity-50' 
                          : isSelected 
                            ? 'bg-white shadow-[0_0_15px_rgba(255,255,255,0.8)] scale-110 z-10 border-2 border-white' 
                            : `${tier.color} hover:opacity-80 hover:scale-105 border border-transparent opacity-60`}
                      `}
                    >
                      {/* Hover Tooltip */}
                      {!isOccupied && (
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max hidden group-hover:block bg-black border border-white/20 px-2 py-1 text-[10px] text-white font-mono z-20 pointer-events-none">
                          {String.fromCharCode(65 + r)}{c + 1} - Ξ{tier.price}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
            <div className="text-xs text-gray-600 font-mono mt-2">AFT</div>
          </div>
        </div>

        {/* Right: Selection Details */}
        <div className="w-full lg:w-80 bg-black/50 p-6 border-l border-white/10 flex flex-col">
          <h4 className="text-sm font-mono text-cyan-500 mb-6 uppercase tracking-widest border-b border-white/10 pb-2">Selection Summary</h4>
          
          {selectedSeat ? (
            <div className="space-y-6 flex-1">
              <div>
                <div className="text-xs text-gray-500 uppercase">Seat Number</div>
                <div className="text-4xl font-bold text-white">{String.fromCharCode(65 + selectedSeat.r)}{selectedSeat.c + 1}</div>
              </div>
              
              <div>
                <div className="text-xs text-gray-500 uppercase">Tier Class</div>
                <div className={`text-sm font-bold ${selectedSeat.color.replace('bg-', 'text-')} font-mono`}>
                  {selectedSeat.name}
                </div>
              </div>

              <div className="pt-6 border-t border-white/10">
                <div className="flex justify-between items-end">
                  <span className="text-xs text-gray-500 uppercase">Total Price</span>
                  <span className="text-2xl font-mono text-cyan-400">Ξ {selectedSeat.price.toLocaleString()}</span>
                </div>
              </div>

              <button onClick={onConfirm} className="w-full bg-white text-black font-bold py-4 uppercase tracking-widest hover:bg-cyan-400 transition-colors">
                Confirm Seat
              </button>
            </div>
          ) : (
             <div className="flex-1 flex flex-col items-center justify-center text-gray-600 gap-4">
               <MousePointer2 size={32} className="animate-bounce opacity-50"/>
               <p className="text-xs text-center uppercase tracking-widest">Select a seat from the map<br/>to view details</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- Main Application ---

export default function AetherVoyages() {
  const [scrolled, setScrolled] = useState(false);
  const [bookingStep, setBookingStep] = useState(1); // 1: Form, 2: Seats

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleBookingSubmit = () => {
    setBookingStep(2);
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-cyan-500 selection:text-black overflow-x-hidden">
      
      {/* Animated Starfield Background (More prominent with Galaxy) */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Main Galaxy Image */}
        <img 
          src={"https://images.unsplash.com/photo-1504310578500-1c6407ca8d81?q=80&w=2000&auto=format&fit=crop"} 
          alt="Milky Way Galaxy" 
          className="absolute inset-0 w-full h-full object-cover animate-[kenburns_180s_ease-out_infinite_alternate]"
        />

        {/* Dense Starfield overlay */}
        {[...Array(150)].map((_, i) => (
          <div key={i} className="absolute bg-white rounded-full opacity-70 animate-pulse"
            style={{
              top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%`,
              width: `${Math.random() * 2 + 1}px`, height: `${Math.random() * 2 + 1}px`,
              animationDuration: `${Math.random() * 5 + 3}s`, animationDelay: `${Math.random() * 3}s`
            }}
          ></div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black/80"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-cyan-900/10 via-transparent to-transparent"></div>
      </div>

      {/* Navbar */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/90 backdrop-blur-lg border-b border-white/10 py-4' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
            <div className="w-8 h-8 border border-cyan-400 rotate-45 flex items-center justify-center">
              <div className="w-4 h-4 bg-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.8)]"></div>
            </div>
            <span className="text-2xl font-bold tracking-widest font-mono">AETHER</span>
          </div>
          <div className="hidden md:flex gap-12">
            <NavLink active>Home</NavLink>
            <NavLink>Destinations</NavLink>
            <NavLink>Fleet</NavLink>
            <NavLink>Booking</NavLink>
          </div>
          <button className="hidden md:block border border-white/20 px-6 py-2 text-xs uppercase tracking-widest hover:bg-cyan-500 hover:text-black hover:border-cyan-500 transition-all">
            Login Class A
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#000_100%)] z-10 pointer-events-none"></div>
        
        <div className="relative z-20 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center w-full">
          
          {/* Hero Text & Trailer */}
          <div className="space-y-8 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 border border-cyan-500/30 bg-cyan-500/5 px-3 py-1 text-cyan-400 text-xs tracking-widest uppercase">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
              System Online • 2098.11.20
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold leading-tight">
              BEYOND THE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 via-cyan-500 to-purple-500">HORIZON</span>
            </h1>
            
            <p className="text-gray-400 text-lg max-w-md leading-relaxed font-light border-l-2 border-cyan-500 pl-6">
              Experience the silence of the void in the <span className="text-white font-bold">Torus One</span>. The galaxy's first fully transparent, gravity-stabilized luxury cruiser.
            </p>

            {/* Cinematic Trailer */}
            <CinematicTrailer />
          </div>

          {/* Hero Visual: The Ship */}
          <div className="flex flex-col justify-center items-center relative order-1 lg:order-2">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none"></div>
            <TorusShip />
            
            {/* Floating HUD Elements */}
            <div className="absolute top-0 right-0 text-right hidden lg:block animate-pulse">
              <div className="text-xs text-cyan-500 font-mono mb-1">HULL INTEGRITY</div>
              <div className="text-2xl font-mono">100%</div>
              <div className="w-32 h-1 bg-gray-800 mt-1"><div className="w-full h-full bg-cyan-500"></div></div>
            </div>
          </div>
        </div>
      </header>

      {/* Stats Section */}
      <section className="py-24 border-y border-white/5 bg-black/50 relative z-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <StatCard icon={Wind} label="Cruising Speed" value="0.15 c" />
            <StatCard icon={Globe} label="Destinations" value="12" />
            <StatCard icon={Shield} label="Safety Rating" value="AAA+" />
            <StatCard icon={Zap} label="Energy Output" value="4.2 PW" />
          </div>
        </div>
      </section>

      {/* Destinations Section (Fixed Images) */}
      <section className="py-32 relative bg-black">
        <div className="max-w-7xl mx-auto px-6 mb-16 flex justify-between items-end">
          <div>
            <h2 className="text-4xl font-bold mb-2">INTERSTELLAR <span className="text-cyan-400">GATEWAYS</span></h2>
            <p className="text-gray-400">Choose your next horizon.</p>
          </div>
          <div className="text-cyan-500 font-mono text-xs border border-cyan-500/30 px-3 py-1 animate-pulse">
            SECTOR 7G // ACTIVE
          </div>
        </div>

        <div className="grid md:grid-cols-3 border-y border-white/10">
          <DestinationCard 
            title="NEON MARS" 
            dist="225 Million KM" 
            price="Ξ 450,000" 
            // Vibrant Red Mars with lights
            image={"https://images.unsplash.com/photo-1632395627760-b98331374485?q=80&w=1600&auto=format&fit=crop"}
          />
          <DestinationCard 
            title="TITAN PRIME" 
            dist="1.4 Billion KM" 
            price="Ξ 820,000" 
            // Saturn Rings
            image={"https://images.unsplash.com/photo-1614730341194-75c60740a070?q=80&w=1600&auto=format&fit=crop"} 
          />
          <DestinationCard 
            title="EUROPA DEPTHS" 
            dist="628 Million KM" 
            price="Ξ 600,000" 
            // Icy Moon
            image={"https://images.unsplash.com/photo-1614726365723-49cfa0950729?q=80&w=1600&auto=format&fit=crop"} 
          />
        </div>
      </section>

      {/* Fleet Section */}
      <section className="py-32 relative bg-zinc-950 border-b border-white/5">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="mb-16">
            <h2 className="text-4xl font-bold mb-4">THE <span className="text-cyan-400">FLEET</span></h2>
            <div className="w-24 h-1 bg-cyan-500"></div>
          </div>

          <div className="space-y-12">
            <FleetCard 
              name="AETHER VANGUARD" 
              classType="EXPLORER" 
              specs={{ "Length": "850m", "Capacity": "2400", "Engine": "Fusion V2", "Range": "50 LY" }}
              image={"https://images.unsplash.com/photo-1536697246787-1f7ae568d89a?q=80&w=2000&auto=format&fit=crop"}
            />
            <FleetCard 
              name="OBSERVATORY X" 
              classType="LUXURY" 
              specs={{ "Length": "400m", "Capacity": "500", "Engine": "Ion Drive", "Range": "Solar Sys" }}
              image={"https://images.unsplash.com/photo-1518364538800-6bae3c2ea0f2?q=80&w=2000&auto=format&fit=crop"}
            />
          </div>
        </div>
      </section>

      {/* Booking Terminal with Seat Selection */}
      <section className="py-32 bg-black border-t border-white/10">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-2">SECURE YOUR <span className="text-cyan-400">SEAT</span></h2>
            <div className="text-xs font-mono text-gray-500 tracking-[0.5em]">ENCRYPTED TRANSMISSION</div>
          </div>

          {/* Booking Steps Indicator */}
          <div className="flex justify-center gap-4 mb-8">
             <div className={`h-1 w-16 transition-colors ${bookingStep >= 1 ? 'bg-cyan-500' : 'bg-gray-800'}`}></div>
             <div className={`h-1 w-16 transition-colors ${bookingStep >= 2 ? 'bg-cyan-500' : 'bg-gray-800'}`}></div>
             <div className={`h-1 w-16 transition-colors ${bookingStep >= 3 ? 'bg-cyan-500' : 'bg-gray-800'}`}></div>
          </div>

          {bookingStep === 1 ? (
            <div className="bg-zinc-900/50 border border-white/10 p-8 md:p-12 relative overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
              {/* Decorative Scanning Line */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-cyan-500/50 animate-[scan_3s_linear_infinite]"></div>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-cyan-500 uppercase">Citizen ID / Name</label>
                    <div className="flex items-center bg-black border border-white/20 p-3 focus-within:border-cyan-500 transition-colors">
                      <User size={16} className="text-gray-500 mr-3" />
                      <input type="text" placeholder="John Doe" className="bg-transparent w-full focus:outline-none text-sm font-mono" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-cyan-500 uppercase">Launch Date</label>
                    <div className="flex items-center bg-black border border-white/20 p-3 focus-within:border-cyan-500 transition-colors">
                      <Calendar size={16} className="text-gray-500 mr-3" />
                      <input type="text" placeholder="2098.12.15" className="bg-transparent w-full focus:outline-none text-sm font-mono" />
                    </div>
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-cyan-500 uppercase">Destination Sector</label>
                    <select className="w-full bg-black border border-white/20 p-3 text-sm font-mono text-gray-400 focus:outline-none focus:border-cyan-500">
                      <option>Mars Colony Alpha</option>
                      <option>Titan Prime Resort</option>
                      <option>Deep Space Nebula</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                     <label className="text-xs font-mono text-cyan-500 uppercase">Credits Payment</label>
                     <div className="flex items-center bg-black border border-white/20 p-3 focus-within:border-cyan-500 transition-colors">
                      <CreditCard size={16} className="text-gray-500 mr-3" />
                      <input type="text" placeholder="**** **** **** 8899" className="bg-transparent w-full focus:outline-none text-sm font-mono" />
                    </div>
                  </div>
                </div>
              </div>

              <button 
                onClick={handleBookingSubmit}
                className="w-full mt-10 bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-4 uppercase tracking-[0.2em] transition-all hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] flex items-center justify-center gap-2 group"
              >
                Proceed to Seat Selection <ChevronRight className="group-hover:translate-x-1 transition-transform"/>
              </button>
            </div>
          ) : (
            <SeatSelector onConfirm={() => alert("Reservation Confirmed. Welcome aboard.")} />
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/10 bg-black text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
          <div className="w-16 h-16 border-2 border-cyan-500/30 rotate-45 flex items-center justify-center mb-8 hover:rotate-90 transition-transform duration-700">
            <div className="w-8 h-8 bg-cyan-500/20 backdrop-blur-sm"></div>
          </div>
          <h3 className="text-4xl font-mono tracking-[0.5em] mb-12 text-white font-bold">AETHER VOYAGES</h3>
          <div className="text-gray-700 text-[10px] font-mono">
            EST. 2098 • SECTOR 7G • EARTH HQ <br/>
            ALL SYSTEMS NOMINAL
          </div>
        </div>
      </footer>
    </div>
  );
}
