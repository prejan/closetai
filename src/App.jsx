import { useState, useEffect, useRef } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --obsidian: #0A0A0A;
    --ink: #111111;
    --charcoal: #1C1C1C;
    --ash: #2A2A2A;
    --smoke: #3D3D3D;
    --silver: #8A8A8A;
    --pearl: #C8C8C8;
    --cream: #F2EDE4;
    --ivory: #FAF7F2;
    --gold: #C9A96E;
    --gold-light: #E8D5A3;
    --gold-dark: #8B6E3C;
    --white: #FFFFFF;
  }

  body { background: var(--obsidian); color: var(--cream); font-family: 'DM Sans', sans-serif; overflow-x: hidden; }

  .font-display { font-family: 'Cormorant Garamond', serif; }
  .font-ui { font-family: 'Syne', sans-serif; }

  /* Scrollbar */
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: var(--obsidian); }
  ::-webkit-scrollbar-thumb { background: var(--gold-dark); border-radius: 2px; }

  /* Grain overlay */
  .grain::after {
    content: '';
    position: fixed;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
    pointer-events: none;
    z-index: 9999;
    opacity: 0.35;
  }

  /* Animations */
  @keyframes fadeUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
  @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  @keyframes pulse-gold { 0%, 100% { box-shadow: 0 0 0 0 rgba(201,169,110,0.4); } 50% { box-shadow: 0 0 0 8px rgba(201,169,110,0); } }
  @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-8px); } }
  @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }

  .animate-fadeUp { animation: fadeUp 0.7s ease forwards; }
  .animate-fadeIn { animation: fadeIn 0.5s ease forwards; }
  .animate-float { animation: float 4s ease-in-out infinite; }
  .animate-spin { animation: spin 1s linear infinite; }

  .delay-1 { animation-delay: 0.1s; opacity: 0; }
  .delay-2 { animation-delay: 0.2s; opacity: 0; }
  .delay-3 { animation-delay: 0.3s; opacity: 0; }
  .delay-4 { animation-delay: 0.4s; opacity: 0; }
  .delay-5 { animation-delay: 0.5s; opacity: 0; }

  /* Gold shimmer text */
  .gold-shimmer {
    background: linear-gradient(90deg, var(--gold-dark) 0%, var(--gold) 40%, var(--gold-light) 60%, var(--gold) 80%, var(--gold-dark) 100%);
    background-size: 200% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: shimmer 4s linear infinite;
  }

  /* Buttons */
  .btn-gold {
    background: linear-gradient(135deg, var(--gold-dark), var(--gold), var(--gold-light));
    color: var(--obsidian);
    border: none;
    cursor: pointer;
    font-family: 'Syne', sans-serif;
    font-weight: 600;
    letter-spacing: 0.08em;
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
  }
  .btn-gold::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, var(--gold-light), var(--gold));
    opacity: 0;
    transition: opacity 0.3s;
  }
  .btn-gold:hover::before { opacity: 1; }
  .btn-gold:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(201,169,110,0.4); }

  .btn-outline {
    background: transparent;
    color: var(--cream);
    border: 1px solid rgba(201,169,110,0.4);
    cursor: pointer;
    font-family: 'Syne', sans-serif;
    font-weight: 500;
    letter-spacing: 0.06em;
    transition: all 0.3s ease;
  }
  .btn-outline:hover {
    border-color: var(--gold);
    color: var(--gold);
    background: rgba(201,169,110,0.05);
  }

  .btn-ghost {
    background: transparent;
    color: var(--silver);
    border: none;
    cursor: pointer;
    font-family: 'Syne', sans-serif;
    font-weight: 500;
    transition: all 0.3s ease;
  }
  .btn-ghost:hover { color: var(--cream); }

  /* Cards */
  .card {
    background: var(--charcoal);
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 16px;
    transition: all 0.3s ease;
  }
  .card:hover {
    border-color: rgba(201,169,110,0.2);
    transform: translateY(-3px);
    box-shadow: 0 20px 40px rgba(0,0,0,0.4);
  }

  .card-glass {
    background: rgba(28,28,28,0.7);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 16px;
  }

  /* Nav */
  .nav {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 100;
    padding: 20px 40px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: linear-gradient(180deg, rgba(10,10,10,0.95) 0%, transparent 100%);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid rgba(255,255,255,0.04);
  }

  /* Marquee */
  .marquee-track {
    display: flex;
    gap: 60px;
    animation: marquee 25s linear infinite;
    white-space: nowrap;
  }

  /* Input */
  .input-dark {
    background: var(--ash);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 12px;
    color: var(--cream);
    font-family: 'DM Sans', sans-serif;
    outline: none;
    transition: all 0.3s ease;
  }
  .input-dark:focus {
    border-color: var(--gold);
    background: rgba(201,169,110,0.04);
    box-shadow: 0 0 0 3px rgba(201,169,110,0.08);
  }
  .input-dark::placeholder { color: var(--smoke); }

  /* Tag */
  .tag {
    display: inline-flex;
    align-items: center;
    padding: 4px 12px;
    border-radius: 100px;
    font-family: 'Syne', sans-serif;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  .tag-gold { background: rgba(201,169,110,0.15); color: var(--gold); border: 1px solid rgba(201,169,110,0.25); }
  .tag-white { background: rgba(255,255,255,0.08); color: var(--pearl); border: 1px solid rgba(255,255,255,0.12); }
  .tag-green { background: rgba(100,196,130,0.12); color: #64C482; border: 1px solid rgba(100,196,130,0.2); }

  /* Sidebar nav item */
  .nav-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
    border-radius: 12px;
    cursor: pointer;
    transition: all 0.25s ease;
    font-family: 'Syne', sans-serif;
    font-size: 13px;
    font-weight: 500;
    color: var(--silver);
    letter-spacing: 0.04em;
    border: 1px solid transparent;
  }
  .nav-item:hover { background: rgba(255,255,255,0.04); color: var(--cream); }
  .nav-item.active {
    background: rgba(201,169,110,0.1);
    color: var(--gold);
    border-color: rgba(201,169,110,0.2);
  }

  /* Chat bubble */
  .chat-bubble-ai {
    background: var(--ash);
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 4px 16px 16px 16px;
    padding: 14px 18px;
    max-width: 80%;
    font-size: 14px;
    line-height: 1.6;
    color: var(--cream);
  }
  .chat-bubble-user {
    background: linear-gradient(135deg, var(--gold-dark), var(--gold));
    border-radius: 16px 4px 16px 16px;
    padding: 14px 18px;
    max-width: 80%;
    font-size: 14px;
    line-height: 1.6;
    color: var(--obsidian);
    font-weight: 500;
    margin-left: auto;
  }

  /* Stat card */
  .stat-card {
    background: var(--charcoal);
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 16px;
    padding: 24px;
    transition: all 0.3s;
  }
  .stat-card:hover { border-color: rgba(201,169,110,0.2); }

  /* Wardrobe item */
  .wardrobe-item {
    background: var(--charcoal);
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 14px;
    overflow: hidden;
    cursor: pointer;
    transition: all 0.3s ease;
    position: relative;
  }
  .wardrobe-item:hover {
    border-color: rgba(201,169,110,0.3);
    transform: scale(1.02);
    box-shadow: 0 12px 30px rgba(0,0,0,0.5);
  }
  .wardrobe-item .overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.85) 100%);
    opacity: 0;
    transition: opacity 0.3s;
    display: flex;
    align-items: flex-end;
    padding: 12px;
  }
  .wardrobe-item:hover .overlay { opacity: 1; }

  /* Score bar */
  .score-bar-bg { background: var(--ash); border-radius: 100px; height: 6px; overflow: hidden; }
  .score-bar-fill {
    height: 100%;
    border-radius: 100px;
    background: linear-gradient(90deg, var(--gold-dark), var(--gold));
    transition: width 1s ease;
  }

  /* Calendar cell */
  .cal-cell {
    aspect-ratio: 1;
    border-radius: 8px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    cursor: pointer;
    transition: all 0.2s;
    border: 1px solid transparent;
  }
  .cal-cell:hover { background: rgba(255,255,255,0.04); }
  .cal-cell.has-outfit { border-color: rgba(201,169,110,0.3); background: rgba(201,169,110,0.06); }
  .cal-cell.today { border-color: var(--gold); background: rgba(201,169,110,0.12); }
  .cal-cell.other-month { opacity: 0.3; }

  /* Loader */
  .loader {
    width: 20px; height: 20px;
    border: 2px solid rgba(201,169,110,0.2);
    border-top-color: var(--gold);
    border-radius: 50%;
  }

  /* Hero background */
  .hero-bg {
    background:
      radial-gradient(ellipse 80% 50% at 50% -20%, rgba(201,169,110,0.15) 0%, transparent 60%),
      radial-gradient(ellipse 40% 40% at 80% 60%, rgba(201,169,110,0.08) 0%, transparent 50%),
      var(--obsidian);
  }

  /* Section divider */
  .divider { border: none; height: 1px; background: linear-gradient(90deg, transparent, rgba(201,169,110,0.3), transparent); }

  /* Responsive */
  @media (max-width: 768px) {
    .nav { padding: 16px 20px; }
    .hide-mobile { display: none !important; }
  }
`;

// ===================== DATA =====================
const wardrobeItems = [
  { id: 1, name: "Silk Black Shirt", category: "Tops", color: "#1a1a1a", colorName: "Obsidian", style: "Formal", season: "All", emoji: "👔", worn: 12, brand: "Zara" },
  { id: 2, name: "Cream Linen Shirt", category: "Tops", color: "#F2EDE4", colorName: "Cream", style: "Casual", season: "Summer", emoji: "👕", worn: 8, brand: "H&M" },
  { id: 3, name: "Navy Blazer", category: "Outerwear", color: "#1a2744", colorName: "Navy", style: "Formal", season: "All", emoji: "🧥", worn: 5, brand: "Mango" },
  { id: 4, name: "White Oversized Tee", category: "Tops", color: "#FFFFFF", colorName: "White", style: "Casual", season: "Summer", emoji: "👕", worn: 20, brand: "Uniqlo" },
  { id: 5, name: "Charcoal Trousers", category: "Bottoms", color: "#3D3D3D", colorName: "Charcoal", style: "Formal", season: "All", emoji: "👖", worn: 9, brand: "Massimo Dutti" },
  { id: 6, name: "Black Slim Jeans", category: "Bottoms", color: "#111111", colorName: "Black", style: "Casual", season: "All", emoji: "👖", worn: 25, brand: "Levi's" },
  { id: 7, name: "Beige Cargo Pants", category: "Bottoms", color: "#C4A882", colorName: "Beige", style: "Street", season: "All", emoji: "👖", worn: 7, brand: "Carhartt" },
  { id: 8, name: "White Sneakers", category: "Shoes", color: "#FFFFFF", colorName: "White", style: "Casual", season: "All", emoji: "👟", worn: 30, brand: "New Balance" },
  { id: 9, name: "Chelsea Boots", category: "Shoes", color: "#2C1810", colorName: "Brown", style: "Formal", season: "Winter", emoji: "👢", worn: 11, brand: "Thursday" },
  { id: 10, name: "Gold Watch", category: "Accessories", color: "#C9A96E", colorName: "Gold", style: "Formal", season: "All", emoji: "⌚", worn: 18, brand: "Tissot" },
  { id: 11, name: "Black Leather Belt", category: "Accessories", color: "#111111", colorName: "Black", style: "Formal", season: "All", emoji: "🪢", worn: 22, brand: "Generic" },
  { id: 12, name: "Grey Hoodie", category: "Outerwear", color: "#9E9E9E", colorName: "Grey", style: "Casual", season: "Winter", emoji: "🧥", worn: 16, brand: "Champion" },
];

const outfitSuggestions = {
  "Date Night": [
    { name: "Silk Hour", items: ["Silk Black Shirt", "Charcoal Trousers", "Chelsea Boots", "Gold Watch"], score: 9.2, vibe: "Mysterious & Refined" },
    { name: "Monochrome", items: ["White Oversized Tee", "Black Slim Jeans", "White Sneakers", "Black Leather Belt"], score: 8.5, vibe: "Effortlessly Cool" },
  ],
  "Formal Meeting": [
    { name: "Power Suit", items: ["Navy Blazer", "Silk Black Shirt", "Charcoal Trousers", "Chelsea Boots"], score: 9.7, vibe: "Commanding Presence" },
    { name: "Smart Classic", items: ["Cream Linen Shirt", "Charcoal Trousers", "Chelsea Boots", "Gold Watch"], score: 8.9, vibe: "Confident & Clean" },
  ],
  "Casual Outing": [
    { name: "Street Ready", items: ["White Oversized Tee", "Beige Cargo Pants", "White Sneakers", "Black Leather Belt"], score: 8.8, vibe: "Urban Explorer" },
    { name: "Laid Back", items: ["Cream Linen Shirt", "Black Slim Jeans", "White Sneakers"], score: 8.1, vibe: "Easy Going" },
  ],
  "Party": [
    { name: "Night Mode", items: ["Silk Black Shirt", "Black Slim Jeans", "Chelsea Boots", "Gold Watch"], score: 9.4, vibe: "Dark Luxe" },
    { name: "Statement", items: ["Grey Hoodie", "Beige Cargo Pants", "White Sneakers", "Gold Watch"], score: 7.8, vibe: "Street Chic" },
  ],
};

const chatHistory = [
  { role: "ai", text: "Hello! I'm your personal AI Stylist. I've analyzed your wardrobe of 12 items. What occasion are you dressing for today? ✨" },
];

const chatSuggestions = [
  "What should I wear for a date night?",
  "Which colors suit warm skin tone?",
  "Suggest a casual weekend outfit",
  "What am I missing in my wardrobe?",
];

// ===================== ICONS =====================
const Icon = ({ name, size = 18, color = "currentColor" }) => {
  const icons = {
    home: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
    grid: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
    sparkles: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v1m0 16v1M3 12h1m16 0h1M5.6 5.6l.7.7m11.4-.7-.7.7M5.6 18.4l.7-.7m11.4.7-.7-.7"/><path d="M12 8a4 4 0 0 1 0 8 4 4 0 0 1 0-8z"/></svg>,
    chat: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
    calendar: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
    chart: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/></svg>,
    upload: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></svg>,
    settings: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
    send: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
    plus: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    star: <svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke={color} strokeWidth="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
    arrow: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
    dice: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="3"/><circle cx="8" cy="8" r="1.5" fill={color}/><circle cx="16" cy="8" r="1.5" fill={color}/><circle cx="12" cy="12" r="1.5" fill={color}/><circle cx="8" cy="16" r="1.5" fill={color}/><circle cx="16" cy="16" r="1.5" fill={color}/></svg>,
    user: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
    check: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
    sun: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>,
    menu: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
    x: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
    share: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>,
    heart: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  };
  return icons[name] || null;
};

// ===================== LANDING PAGE =====================
function LandingPage({ onEnter }) {
  const [email, setEmail] = useState("");
  
  const features = [
    { icon: "grid", title: "Digital Wardrobe", desc: "Upload every piece you own. AI organizes it all." },
    { icon: "sparkles", title: "AI Outfit Generator", desc: "10 occasions. Infinite combinations. Zero effort." },
    { icon: "chat", title: "Personal Stylist Chat", desc: "Ask anything. Get styled by AI in seconds." },
    { icon: "chart", title: "Wardrobe Analytics", desc: "Know your most worn, cost per wear & sustainability score." },
    { icon: "sun", title: "Body & Skin Analysis", desc: "Upload a selfie. Get personalized color & fit advice." },
    { icon: "calendar", title: "Outfit Planner", desc: "Plan your looks weeks ahead. Never repeat accidentally." },
  ];

  const occasions = ["Date Night", "Job Interview", "Party", "Casual Outing", "Formal Meeting", "Travel", "Wedding", "Gym", "Festival", "College"];
  const marqueeItems = [...occasions, ...occasions];

  return (
    <div style={{ minHeight: "100vh", background: "var(--obsidian)" }}>
      {/* Nav */}
      <nav className="nav">
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 28, height: 28, background: "linear-gradient(135deg, var(--gold-dark), var(--gold))", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 14 }}>✦</span>
          </div>
          <span className="font-ui" style={{ fontSize: 16, fontWeight: 700, letterSpacing: "0.06em", color: "var(--cream)" }}>CLOSET AI</span>
        </div>
        <div className="hide-mobile" style={{ display: "flex", gap: 32 }}>
          {["Features", "How It Works", "Pricing"].map(item => (
            <button key={item} className="btn-ghost" style={{ fontSize: 13, padding: 0 }}>{item}</button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <button className="btn-outline" style={{ padding: "10px 20px", borderRadius: 10, fontSize: 13 }}>Sign In</button>
          <button className="btn-gold" style={{ padding: "10px 20px", borderRadius: 10, fontSize: 13 }} onClick={onEnter}>Try Free</button>
        </div>
      </nav>

      {/* Hero */}
      <div className="hero-bg" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "120px 24px 80px" }}>
        <div style={{ maxWidth: 800 }}>
          <div className="animate-fadeUp delay-1" style={{ marginBottom: 24 }}>
            <span className="tag tag-gold">✦ AI-Powered Styling Platform</span>
          </div>
          <h1 className="font-display animate-fadeUp delay-2" style={{ fontSize: "clamp(52px, 10vw, 120px)", lineHeight: 0.95, fontWeight: 300, color: "var(--cream)", marginBottom: 24 }}>
            Your Wardrobe.<br />
            <em className="gold-shimmer" style={{ fontStyle: "italic" }}>Smarter.</em>
          </h1>
          <p className="animate-fadeUp delay-3" style={{ fontSize: 18, color: "var(--silver)", lineHeight: 1.7, maxWidth: 520, margin: "0 auto 48px", fontWeight: 300 }}>
            Upload your clothes once. Get AI-powered outfit suggestions for any occasion, tailored to your body type and skin tone.
          </p>
          <div className="animate-fadeUp delay-4" style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn-gold" style={{ padding: "16px 40px", borderRadius: 14, fontSize: 15 }} onClick={onEnter}>
              Start Styling Free →
            </button>
            <button className="btn-outline" style={{ padding: "16px 32px", borderRadius: 14, fontSize: 15 }}>
              Watch Demo
            </button>
          </div>
          <p className="animate-fadeUp delay-5" style={{ fontSize: 12, color: "var(--smoke)", marginTop: 20 }}>
            No credit card required · 12 items free
          </p>
        </div>
      </div>

      {/* Marquee */}
      <div style={{ padding: "24px 0", borderTop: "1px solid rgba(255,255,255,0.04)", borderBottom: "1px solid rgba(255,255,255,0.04)", overflow: "hidden", background: "rgba(201,169,110,0.03)" }}>
        <div className="marquee-track">
          {marqueeItems.map((item, i) => (
            <span key={i} className="font-ui" style={{ fontSize: 12, letterSpacing: "0.14em", color: "var(--silver)", textTransform: "uppercase", flexShrink: 0 }}>
              ✦ {item}
            </span>
          ))}
        </div>
      </div>

      {/* How It Works */}
      <div style={{ padding: "100px 40px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <span className="tag tag-white" style={{ marginBottom: 16, display: "inline-flex" }}>How It Works</span>
          <h2 className="font-display" style={{ fontSize: "clamp(36px, 6vw, 64px)", fontWeight: 300, color: "var(--cream)", lineHeight: 1.1 }}>
            Three steps to your<br /><em style={{ color: "var(--gold)" }}>perfect look</em>
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
          {[
            { n: "01", title: "Upload Your Wardrobe", desc: "Photograph each item. AI automatically tags category, color, and style.", emoji: "📸" },
            { n: "02", title: "Set Your Profile", desc: "Tell us your body type, skin tone, and style preferences. Takes 2 minutes.", emoji: "🎨" },
            { n: "03", title: "Get Styled Instantly", desc: "Choose an occasion. AI curates outfit combinations from your own clothes.", emoji: "✨" },
          ].map(step => (
            <div key={step.n} className="card" style={{ padding: 32, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 16, right: 16, fontSize: 40, opacity: 0.15, fontFamily: "Syne" }}>{step.n}</div>
              <div style={{ fontSize: 40, marginBottom: 20 }}>{step.emoji}</div>
              <h3 className="font-ui" style={{ fontSize: 18, fontWeight: 600, color: "var(--cream)", marginBottom: 12 }}>{step.title}</h3>
              <p style={{ fontSize: 14, color: "var(--silver)", lineHeight: 1.7 }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Features Bento Grid */}
      <div style={{ padding: "0 40px 100px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <h2 className="font-display" style={{ fontSize: "clamp(36px, 6vw, 64px)", fontWeight: 300, color: "var(--cream)", lineHeight: 1.1 }}>
            Everything you need<br />to dress <em style={{ color: "var(--gold)" }}>brilliantly</em>
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gridTemplateRows: "auto auto", gap: 16 }}>
          {features.map((f, i) => (
            <div key={i} className="card" style={{
              padding: 28,
              gridColumn: i === 0 ? "1 / 3" : i === 3 ? "2 / 4" : undefined,
              background: i === 0 ? "linear-gradient(135deg, rgba(201,169,110,0.1) 0%, var(--charcoal) 60%)" : undefined,
              borderColor: i === 0 ? "rgba(201,169,110,0.2)" : undefined,
            }}>
              <div style={{ marginBottom: 16, color: "var(--gold)" }}>
                <Icon name={f.icon} size={24} color="var(--gold)" />
              </div>
              <h3 className="font-ui" style={{ fontSize: 17, fontWeight: 600, color: "var(--cream)", marginBottom: 10 }}>{f.title}</h3>
              <p style={{ fontSize: 13, color: "var(--silver)", lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div style={{ padding: "80px 40px", textAlign: "center", borderTop: "1px solid rgba(255,255,255,0.04)", background: "radial-gradient(ellipse 60% 60% at 50% 100%, rgba(201,169,110,0.08) 0%, transparent 70%)" }}>
        <h2 className="font-display" style={{ fontSize: "clamp(40px, 7vw, 80px)", fontWeight: 300, color: "var(--cream)", marginBottom: 24, lineHeight: 1 }}>
          Ready to meet<br />your AI stylist?
        </h2>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginBottom: 16, flexWrap: "wrap" }}>
          <input
            className="input-dark"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="your@email.com"
            style={{ padding: "14px 20px", fontSize: 14, width: 280 }}
          />
          <button className="btn-gold" style={{ padding: "14px 28px", borderRadius: 12, fontSize: 14 }} onClick={onEnter}>
            Get Early Access
          </button>
        </div>
        <p style={{ fontSize: 12, color: "var(--smoke)" }}>Join 4,200+ fashion lovers already on the waitlist</p>
      </div>

      {/* Footer */}
      <div style={{ padding: "32px 40px", borderTop: "1px solid rgba(255,255,255,0.04)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
        <span className="font-ui" style={{ fontSize: 14, fontWeight: 700, color: "var(--silver)" }}>CLOSET AI</span>
        <p style={{ fontSize: 12, color: "var(--smoke)" }}>© 2025 Closet AI. All rights reserved.</p>
        <div style={{ display: "flex", gap: 20 }}>
          {["Privacy", "Terms", "Contact"].map(l => (
            <button key={l} className="btn-ghost" style={{ fontSize: 12, padding: 0 }}>{l}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ===================== SIDEBAR =====================
function Sidebar({ active, setActive, collapsed, setCollapsed }) {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: "home" },
    { id: "wardrobe", label: "My Wardrobe", icon: "grid" },
    { id: "generator", label: "Outfit Generator", icon: "sparkles" },
    { id: "chat", label: "AI Stylist", icon: "chat" },
    { id: "planner", label: "Outfit Planner", icon: "calendar" },
    { id: "analytics", label: "Analytics", icon: "chart" },
    { id: "upload", label: "Upload Clothes", icon: "upload" },
    { id: "settings", label: "Settings", icon: "settings" },
  ];

  return (
    <div style={{
      width: collapsed ? 68 : 230,
      background: "var(--ink)",
      borderRight: "1px solid rgba(255,255,255,0.05)",
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      padding: "20px 12px",
      transition: "width 0.3s ease",
      flexShrink: 0,
      position: "sticky",
      top: 0,
      overflow: "hidden",
    }}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 4px 24px", borderBottom: "1px solid rgba(255,255,255,0.05)", marginBottom: 16 }}>
        <div style={{ width: 32, height: 32, background: "linear-gradient(135deg, var(--gold-dark), var(--gold))", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <span style={{ fontSize: 16 }}>✦</span>
        </div>
        {!collapsed && <span className="font-ui" style={{ fontSize: 15, fontWeight: 700, color: "var(--cream)", letterSpacing: "0.06em", whiteSpace: "nowrap" }}>CLOSET AI</span>}
        {!collapsed && <button onClick={() => setCollapsed(true)} className="btn-ghost" style={{ marginLeft: "auto", padding: 4 }}><Icon name="x" size={14} /></button>}
      </div>
      {collapsed && <button onClick={() => setCollapsed(false)} className="btn-ghost" style={{ padding: "8px 4px", marginBottom: 8 }}><Icon name="menu" size={18} /></button>}

      {/* Nav */}
      <div style={{ display: "flex", flexDirection: "column", gap: 4, flex: 1 }}>
        {navItems.map(item => (
          <div key={item.id} className={`nav-item ${active === item.id ? "active" : ""}`} onClick={() => setActive(item.id)} title={collapsed ? item.label : ""} style={{ justifyContent: collapsed ? "center" : "flex-start", padding: collapsed ? "12px" : "12px 16px" }}>
            <Icon name={item.icon} size={17} color="currentColor" />
            {!collapsed && <span style={{ whiteSpace: "nowrap" }}>{item.label}</span>}
          </div>
        ))}
      </div>

      {/* Profile */}
      {!collapsed && (
        <div style={{ padding: "12px", background: "var(--charcoal)", borderRadius: 12, display: "flex", gap: 10, alignItems: "center", marginTop: 8 }}>
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg, var(--gold-dark), var(--gold))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>A</div>
          <div>
            <div className="font-ui" style={{ fontSize: 12, fontWeight: 600, color: "var(--cream)" }}>Alex Chen</div>
            <div style={{ fontSize: 11, color: "var(--silver)" }}>Pro Plan</div>
          </div>
        </div>
      )}
    </div>
  );
}

// ===================== DASHBOARD =====================
function Dashboard({ setActive }) {
  const totalWorn = wardrobeItems.reduce((a, b) => a + b.worn, 0);
  const stats = [
    { label: "Total Items", value: wardrobeItems.length, sub: "+2 this week", color: "var(--gold)" },
    { label: "Outfits Generated", value: 47, sub: "This month", color: "#64C482" },
    { label: "Style Score", value: "8.7", sub: "Top 15% of users", color: "#8B8BFF" },
    { label: "Sustainability", value: "A+", sub: "98% utilization", color: "#FF8B64" },
  ];

  return (
    <div style={{ padding: "32px", overflow: "auto", flex: 1 }}>
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <h1 className="font-display" style={{ fontSize: 42, fontWeight: 300, color: "var(--cream)", lineHeight: 1 }}>
          Good Morning, <em style={{ color: "var(--gold)" }}>Alex</em>
        </h1>
        <p style={{ color: "var(--silver)", marginTop: 8, fontSize: 14 }}>Tuesday, March 11 · Chennai, 32°C ☀️</p>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16, marginBottom: 32 }}>
        {stats.map((s, i) => (
          <div key={i} className="stat-card">
            <div style={{ fontSize: 11, color: "var(--silver)", fontFamily: "Syne", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>{s.label}</div>
            <div className="font-display" style={{ fontSize: 38, color: s.color, lineHeight: 1, marginBottom: 6 }}>{s.value}</div>
            <div style={{ fontSize: 12, color: "var(--smoke)" }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Today's Recommendation + Recent */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 32 }}>
        {/* Today's Pick */}
        <div className="card" style={{ padding: 28, background: "linear-gradient(135deg, rgba(201,169,110,0.08), var(--charcoal))", borderColor: "rgba(201,169,110,0.2)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <span className="tag tag-gold">Today's Pick</span>
            <button className="btn-ghost" style={{ fontSize: 12 }} onClick={() => setActive("generator")}>Regenerate</button>
          </div>
          <h3 className="font-display" style={{ fontSize: 24, color: "var(--cream)", marginBottom: 4 }}>Casual Luxe</h3>
          <p style={{ fontSize: 12, color: "var(--silver)", marginBottom: 20 }}>Perfect for the Chennai heat today</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {["Cream Linen Shirt", "Black Slim Jeans", "White Sneakers", "Gold Watch"].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", background: "rgba(0,0,0,0.2)", borderRadius: 10, border: "1px solid rgba(255,255,255,0.05)" }}>
                <span style={{ fontSize: 18 }}>{wardrobeItems.find(w => w.name === item)?.emoji || "👕"}</span>
                <span style={{ fontSize: 13, color: "var(--cream)" }}>{item}</span>
                <span className="tag tag-white" style={{ marginLeft: "auto", fontSize: 10 }}>✓</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 20, display: "flex", gap: 10 }}>
            <button className="btn-gold" style={{ flex: 1, padding: "10px", borderRadius: 10, fontSize: 13 }}>Wear Today</button>
            <button className="btn-outline" style={{ padding: "10px 14px", borderRadius: 10, fontSize: 13 }} onClick={() => setActive("generator")}>
              <Icon name="dice" size={16} />
            </button>
          </div>
        </div>

        {/* Quick Actions */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {[
            { title: "AI Stylist Chat", desc: "Ask your stylist anything", icon: "chat", action: "chat", color: "#8B8BFF" },
            { title: "Add New Item", desc: "Upload clothes to wardrobe", icon: "upload", action: "upload", color: "var(--gold)" },
            { title: "Surprise Outfit", desc: "Let AI pick for you", icon: "dice", action: "generator", color: "#64C482" },
          ].map((item, i) => (
            <div key={i} className="card" style={{ padding: 20, cursor: "pointer", display: "flex", alignItems: "center", gap: 16 }} onClick={() => setActive(item.action)}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: `rgba(${item.color === "var(--gold)" ? "201,169,110" : item.color === "#8B8BFF" ? "139,139,255" : "100,196,130"},0.12)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name={item.icon} size={20} color={item.color} />
              </div>
              <div>
                <div className="font-ui" style={{ fontSize: 14, fontWeight: 600, color: "var(--cream)" }}>{item.title}</div>
                <div style={{ fontSize: 12, color: "var(--silver)" }}>{item.desc}</div>
              </div>
              <div style={{ marginLeft: "auto" }}><Icon name="arrow" size={16} color="var(--smoke)" /></div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Wardrobe */}
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h2 className="font-ui" style={{ fontSize: 16, fontWeight: 600, color: "var(--cream)" }}>Recent Items</h2>
          <button className="btn-ghost" style={{ fontSize: 13 }} onClick={() => setActive("wardrobe")}>View All →</button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))", gap: 12 }}>
          {wardrobeItems.slice(0, 6).map(item => (
            <div key={item.id} className="wardrobe-item" style={{ aspectRatio: "1" }}>
              <div style={{ width: "100%", height: "100%", background: `linear-gradient(135deg, ${item.color}22, ${item.color}11)`, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 8, padding: 12 }}>
                <span style={{ fontSize: 32 }}>{item.emoji}</span>
                <span style={{ fontSize: 10, color: "var(--pearl)", textAlign: "center", lineHeight: 1.3 }}>{item.name}</span>
              </div>
              <div className="overlay">
                <span className="tag tag-gold" style={{ fontSize: 9 }}>{item.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ===================== WARDROBE =====================
function Wardrobe() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const categories = ["All", "Tops", "Bottoms", "Outerwear", "Shoes", "Accessories"];

  const filtered = wardrobeItems.filter(item =>
    (filter === "All" || item.category === filter) &&
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "32px", overflow: "auto", flex: 1 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 28 }}>
        <div>
          <h1 className="font-display" style={{ fontSize: 42, fontWeight: 300, color: "var(--cream)" }}>My <em style={{ color: "var(--gold)" }}>Wardrobe</em></h1>
          <p style={{ color: "var(--silver)", fontSize: 14, marginTop: 4 }}>{wardrobeItems.length} items · 4 categories</p>
        </div>
        <button className="btn-gold" style={{ padding: "12px 22px", borderRadius: 12, fontSize: 13, display: "flex", alignItems: "center", gap: 8 }}>
          <Icon name="plus" size={16} /> Add Item
        </button>
      </div>

      {/* Search & Filter */}
      <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap" }}>
        <input className="input-dark" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search items..." style={{ padding: "10px 16px", fontSize: 13, flex: 1, minWidth: 200 }} />
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => setFilter(cat)}
              style={{ padding: "10px 16px", borderRadius: 10, fontSize: 12, cursor: "pointer", fontFamily: "Syne", fontWeight: 500, letterSpacing: "0.04em", transition: "all 0.2s", border: "1px solid", borderColor: filter === cat ? "var(--gold)" : "rgba(255,255,255,0.08)", background: filter === cat ? "rgba(201,169,110,0.1)" : "var(--ash)", color: filter === cat ? "var(--gold)" : "var(--silver)" }}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 14 }}>
        {filtered.map(item => (
          <div key={item.id} className="wardrobe-item" style={{ aspectRatio: "3/4" }}>
            <div style={{ width: "100%", height: "100%", background: `linear-gradient(160deg, ${item.color}33, ${item.color}11, var(--charcoal))`, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 12, padding: 16 }}>
              <span style={{ fontSize: 44 }}>{item.emoji}</span>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 12, color: "var(--cream)", fontWeight: 500, lineHeight: 1.3 }}>{item.name}</div>
                <div style={{ fontSize: 10, color: "var(--silver)", marginTop: 4 }}>{item.brand}</div>
              </div>
              <div style={{ position: "absolute", top: 10, right: 10 }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: item.color, border: "1px solid rgba(255,255,255,0.3)" }} />
              </div>
            </div>
            <div className="overlay">
              <div style={{ display: "flex", flexDirection: "column", gap: 4, width: "100%" }}>
                <span className="tag tag-gold" style={{ fontSize: 10 }}>{item.category}</span>
                <span style={{ fontSize: 10, color: "var(--pearl)" }}>Worn {item.worn}x</span>
              </div>
            </div>
          </div>
        ))}
        {/* Add New */}
        <div style={{ aspectRatio: "3/4", border: "2px dashed rgba(201,169,110,0.25)", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 12, cursor: "pointer", transition: "all 0.3s" }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--gold)"; e.currentTarget.style.background = "rgba(201,169,110,0.04)"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(201,169,110,0.25)"; e.currentTarget.style.background = "transparent"; }}>
          <Icon name="plus" size={28} color="var(--gold)" />
          <span style={{ fontSize: 12, color: "var(--silver)", textAlign: "center", padding: "0 12px" }}>Add new item</span>
        </div>
      </div>
    </div>
  );
}

// ===================== OUTFIT GENERATOR =====================
function OutfitGenerator() {
  const [occasion, setOccasion] = useState("");
  const [outfits, setOutfits] = useState([]);
  const [loading, setLoading] = useState(false);
  const [rated, setRated] = useState({});

  const occasions = ["Date Night", "Formal Meeting", "Casual Outing", "Party", "Job Interview", "Travel", "Wedding", "Festival", "Gym", "College"];

  const generateOutfits = () => {
    if (!occasion) return;
    setLoading(true);
    setOutfits([]);
    setTimeout(() => {
      const results = outfitSuggestions[occasion] || outfitSuggestions["Casual Outing"];
      setOutfits(results);
      setLoading(false);
    }, 1800);
  };

  const randomize = () => {
    const random = occasions[Math.floor(Math.random() * occasions.length)];
    setOccasion(random);
  };

  return (
    <div style={{ padding: "32px", overflow: "auto", flex: 1 }}>
      <div style={{ marginBottom: 32 }}>
        <h1 className="font-display" style={{ fontSize: 42, fontWeight: 300, color: "var(--cream)" }}>Outfit <em style={{ color: "var(--gold)" }}>Generator</em></h1>
        <p style={{ color: "var(--silver)", fontSize: 14, marginTop: 4 }}>AI picks the best combinations from your wardrobe</p>
      </div>

      {/* Occasion Picker */}
      <div className="card" style={{ padding: 28, marginBottom: 28 }}>
        <h3 className="font-ui" style={{ fontSize: 14, fontWeight: 600, color: "var(--cream)", marginBottom: 16, letterSpacing: "0.05em" }}>SELECT OCCASION</h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 20 }}>
          {occasions.map(occ => (
            <button key={occ} onClick={() => setOccasion(occ)} style={{ padding: "10px 18px", borderRadius: 100, fontSize: 13, cursor: "pointer", fontFamily: "DM Sans", transition: "all 0.2s", border: "1px solid", borderColor: occasion === occ ? "var(--gold)" : "rgba(255,255,255,0.08)", background: occasion === occ ? "rgba(201,169,110,0.15)" : "var(--ash)", color: occasion === occ ? "var(--gold)" : "var(--silver)", fontWeight: occasion === occ ? 500 : 400 }}>
              {occ}
            </button>
          ))}
        </div>

        {/* Filters */}
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {[{ label: "Body Type", value: "Athletic" }, { label: "Skin Tone", value: "Warm" }, { label: "Weather", value: "Hot 32°C" }].map(f => (
            <div key={f.label} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 14px", background: "var(--ash)", borderRadius: 10, border: "1px solid rgba(255,255,255,0.06)" }}>
              <span style={{ fontSize: 11, color: "var(--silver)", fontFamily: "Syne" }}>{f.label}:</span>
              <span style={{ fontSize: 13, color: "var(--cream)" }}>{f.value}</span>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
          <button className="btn-gold" style={{ padding: "14px 32px", borderRadius: 12, fontSize: 14, flex: 1 }} onClick={generateOutfits} disabled={!occasion}>
            {loading ? "Generating..." : "Generate Outfits ✦"}
          </button>
          <button className="btn-outline" style={{ padding: "14px 20px", borderRadius: 12, fontSize: 14, display: "flex", gap: 8, alignItems: "center" }} onClick={randomize}>
            <Icon name="dice" size={16} /> Surprise Me
          </button>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div style={{ textAlign: "center", padding: "60px 0" }}>
          <div className="loader animate-spin" style={{ margin: "0 auto 16px" }} />
          <p className="font-ui" style={{ fontSize: 13, color: "var(--silver)", letterSpacing: "0.06em" }}>AI IS STYLING YOUR LOOK...</p>
        </div>
      )}

      {/* Results */}
      {outfits.length > 0 && (
        <div>
          <h2 className="font-ui" style={{ fontSize: 14, fontWeight: 600, color: "var(--silver)", letterSpacing: "0.08em", marginBottom: 16 }}>
            {outfits.length} OUTFITS GENERATED FOR "{occasion.toUpperCase()}"
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
            {outfits.map((outfit, i) => (
              <div key={i} className="card" style={{ padding: 24, animation: "fadeUp 0.5s ease forwards", animationDelay: `${i * 0.15}s`, opacity: 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                  <div>
                    <h3 className="font-display" style={{ fontSize: 22, color: "var(--cream)", fontWeight: 400 }}>{outfit.name}</h3>
                    <p style={{ fontSize: 12, color: "var(--gold)", marginTop: 2 }}>{outfit.vibe}</p>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div className="font-display" style={{ fontSize: 28, color: "var(--gold)" }}>{outfit.score}</div>
                    <div style={{ fontSize: 10, color: "var(--silver)" }}>AI Score</div>
                  </div>
                </div>

                {/* Items */}
                <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 20 }}>
                  {outfit.items.map((itemName, j) => {
                    const item = wardrobeItems.find(w => w.name === itemName);
                    return (
                      <div key={j} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", background: "var(--ash)", borderRadius: 10 }}>
                        <span style={{ fontSize: 20 }}>{item?.emoji || "👕"}</span>
                        <div>
                          <div style={{ fontSize: 13, color: "var(--cream)", fontWeight: 500 }}>{itemName}</div>
                          <div style={{ fontSize: 11, color: "var(--silver)" }}>{item?.category} · {item?.colorName}</div>
                        </div>
                        <div style={{ marginLeft: "auto", width: 10, height: 10, borderRadius: "50%", background: item?.color || "#888", border: "1px solid rgba(255,255,255,0.2)" }} />
                      </div>
                    );
                  })}
                </div>

                {/* Score breakdown */}
                <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 20 }}>
                  {[{ label: "Color Harmony", val: 92 }, { label: "Occasion Fit", val: 95 }, { label: "Style Cohesion", val: 88 }].map(s => (
                    <div key={s.label}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                        <span style={{ fontSize: 11, color: "var(--silver)" }}>{s.label}</span>
                        <span style={{ fontSize: 11, color: "var(--gold)" }}>{s.val}%</span>
                      </div>
                      <div className="score-bar-bg"><div className="score-bar-fill" style={{ width: `${s.val}%` }} /></div>
                    </div>
                  ))}
                </div>

                <div style={{ display: "flex", gap: 8 }}>
                  <button className="btn-gold" style={{ flex: 1, padding: "10px", borderRadius: 10, fontSize: 12 }}>
                    {rated[i] ? "✓ Saved" : "Save Outfit"}
                  </button>
                  <button className="btn-outline" style={{ padding: "10px 14px", borderRadius: 10 }} onClick={() => setRated(r => ({ ...r, [i]: true }))}>
                    <Icon name="heart" size={15} />
                  </button>
                  <button className="btn-outline" style={{ padding: "10px 14px", borderRadius: 10 }}>
                    <Icon name="share" size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Gap Analysis */}
          <div className="card" style={{ padding: 24, marginTop: 24, borderColor: "rgba(201,169,110,0.2)", background: "rgba(201,169,110,0.04)" }}>
            <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
              <div style={{ fontSize: 28 }}>💡</div>
              <div>
                <h3 className="font-ui" style={{ fontSize: 14, fontWeight: 600, color: "var(--gold)", marginBottom: 6 }}>WARDROBE GAP ANALYSIS</h3>
                <p style={{ fontSize: 13, color: "var(--cream)", lineHeight: 1.7 }}>
                  Add a <strong style={{ color: "var(--gold)" }}>beige linen blazer</strong> to unlock 9 new outfit combinations. A <strong style={{ color: "var(--gold)" }}>white dress shirt</strong> would add 7 more formal looks.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Empty state */}
      {!loading && outfits.length === 0 && (
        <div style={{ textAlign: "center", padding: "80px 0", color: "var(--smoke)" }}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>✦</div>
          <p className="font-display" style={{ fontSize: 24, color: "var(--silver)", fontWeight: 300 }}>Select an occasion above</p>
          <p style={{ fontSize: 14, marginTop: 8 }}>AI will generate outfit suggestions from your wardrobe</p>
        </div>
      )}
    </div>
  );
}

// ===================== AI CHAT =====================
function AIChat() {
  const [messages, setMessages] = useState(chatHistory);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  const getResponse = async (msg) => {
    const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;

    if (!apiKey) {
      return "⚠️ No API key found. Please add **VITE_ANTHROPIC_API_KEY** to your `.env` file and restart the server.";
    }

    const wardrobeSummary = wardrobeItems
      .map(i => `${i.name} (${i.category}, ${i.colorName}, ${i.style}, worn ${i.worn}x)`)
      .join(", ");

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true",
      },
      body: JSON.stringify({
        model: "claude-haiku-4-5-20251001",
        max_tokens: 400,
        system: `You are ARIA, a luxury personal AI stylist for CLOSET AI. Be confident, chic, and concise.

The user's wardrobe: ${wardrobeSummary}

User profile:
- Body type: Athletic
- Skin tone: Warm
- Style preference: Minimal / Smart-Casual
- Location: Chennai, India (hot & humid weather, ~32°C)

Rules:
- Use **bold** around clothing item names
- Keep replies under 120 words
- Be specific — reference actual items from their wardrobe
- Use at most 1 emoji
- Never use bullet lists with dashes, use numbered lists or prose instead`,
        messages: [{ role: "user", content: msg }],
      }),
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err?.error?.message || `API error ${response.status}`);
    }

    const data = await response.json();
    return data.content[0].text;
  };

  const send = async (text) => {
    const msg = (text || input).trim();
    if (!msg) return;
    setInput("");
    setMessages(m => [...m, { role: "user", text: msg }]);
    setLoading(true);
    try {
      const reply = await getResponse(msg);
      setMessages(m => [...m, { role: "ai", text: reply }]);
    } catch (err) {
      setMessages(m => [...m, {
        role: "ai",
        text: `Sorry, something went wrong: **${err.message}**. Check your API key and try again.`,
      }]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, loading]);

  return (
    <div style={{ display: "flex", flexDirection: "column", flex: 1, height: "100%", overflow: "hidden" }}>
      {/* Header */}
      <div style={{ padding: "24px 32px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 44, height: 44, borderRadius: "50%", background: "linear-gradient(135deg, var(--gold-dark), var(--gold))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, animation: "pulse-gold 2s infinite" }}>✦</div>
          <div>
            <h2 className="font-ui" style={{ fontSize: 16, fontWeight: 600, color: "var(--cream)" }}>ARIA — AI Stylist</h2>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#64C482" }} />
              <span style={{ fontSize: 12, color: "var(--silver)" }}>Online · Trained on 50M+ outfits</span>
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflow: "auto", padding: "24px 32px", display: "flex", flexDirection: "column", gap: 16 }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: msg.role === "user" ? "flex-end" : "flex-start", animation: "fadeUp 0.3s ease" }}>
            {msg.role === "ai" && (
              <div style={{ fontSize: 11, color: "var(--silver)", marginBottom: 6, fontFamily: "Syne", letterSpacing: "0.06em" }}>ARIA</div>
            )}
            <div className={msg.role === "ai" ? "chat-bubble-ai" : "chat-bubble-user"}>
              {msg.text.split('\n').map((line, j) => (
                <span key={j} style={{ display: "block" }}>
                  {line.replace(/\*\*(.*?)\*\*/g, (_, text) => text).split(/\*\*(.*?)\*\*/).map((part, k) =>
                    k % 2 === 1 ? <strong key={k} style={{ color: msg.role === "ai" ? "var(--gold)" : "inherit" }}>{part}</strong> : part
                  )}
                </span>
              ))}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ display: "flex", gap: 4 }}>
              {[0,1,2].map(i => (
                <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--gold)", animation: `pulse-gold 1s infinite ${i * 0.2}s`, opacity: 0.6 }} />
              ))}
            </div>
            <span style={{ fontSize: 12, color: "var(--silver)" }}>Aria is styling...</span>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Quick Suggestions */}
      <div style={{ padding: "0 32px 12px", display: "flex", gap: 8, flexWrap: "wrap" }}>
        {chatSuggestions.map((s, i) => (
          <button key={i} onClick={() => send(s)} style={{ padding: "8px 14px", borderRadius: 100, fontSize: 12, cursor: "pointer", fontFamily: "DM Sans", background: "var(--ash)", color: "var(--silver)", border: "1px solid rgba(255,255,255,0.06)", transition: "all 0.2s", whiteSpace: "nowrap" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--gold)"; e.currentTarget.style.color = "var(--gold)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; e.currentTarget.style.color = "var(--silver)"; }}>
            {s}
          </button>
        ))}
      </div>

      {/* Input */}
      <div style={{ padding: "12px 32px 24px", borderTop: "1px solid rgba(255,255,255,0.05)", display: "flex", gap: 12 }}>
        <input
          className="input-dark"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && send()}
          placeholder="Ask your stylist anything..."
          style={{ flex: 1, padding: "14px 18px", fontSize: 14 }}
        />
        <button className="btn-gold" style={{ width: 52, height: 52, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center" }} onClick={() => send()}>
          <Icon name="send" size={18} />
        </button>
      </div>
    </div>
  );
}

// ===================== PLANNER =====================
function Planner() {
  const [selected, setSelected] = useState(11);
  const plannedDates = [5, 9, 11, 14, 18, 22, 25];
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const dates = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <div style={{ padding: "32px", overflow: "auto", flex: 1 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 className="font-display" style={{ fontSize: 42, fontWeight: 300, color: "var(--cream)" }}>Outfit <em style={{ color: "var(--gold)" }}>Planner</em></h1>
        <p style={{ color: "var(--silver)", fontSize: 14, marginTop: 4 }}>Plan your looks for upcoming events</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 24 }}>
        {/* Calendar */}
        <div className="card" style={{ padding: 28 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
            <h2 className="font-display" style={{ fontSize: 26, color: "var(--cream)", fontWeight: 400 }}>March 2026</h2>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn-outline" style={{ padding: "8px 14px", borderRadius: 8, fontSize: 13 }}>‹</button>
              <button className="btn-outline" style={{ padding: "8px 14px", borderRadius: 8, fontSize: 13 }}>›</button>
            </div>
          </div>

          {/* Day headers */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 8, marginBottom: 8 }}>
            {days.map(d => (
              <div key={d} style={{ textAlign: "center", fontSize: 11, color: "var(--silver)", fontFamily: "Syne", letterSpacing: "0.06em" }}>{d}</div>
            ))}
          </div>

          {/* Date grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 6 }}>
            {/* Offset for March 2026 (starts Saturday) */}
            {Array.from({ length: 5 }, (_, i) => (
              <div key={`empty-${i}`} className="cal-cell other-month"><span style={{ color: "var(--smoke)", fontSize: 12 }}>{26 + i}</span></div>
            ))}
            {dates.map(d => (
              <div key={d} className={`cal-cell ${d === selected ? "today" : ""} ${plannedDates.includes(d) ? "has-outfit" : ""}`} onClick={() => setSelected(d)}>
                <span style={{ fontSize: 13, color: d === selected ? "var(--gold)" : "var(--cream)", fontWeight: d === selected ? 600 : 400 }}>{d}</span>
                {plannedDates.includes(d) && <div style={{ width: 4, height: 4, borderRadius: "50%", background: "var(--gold)", marginTop: 2 }} />}
              </div>
            ))}
          </div>
        </div>

        {/* Selected Day */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="card" style={{ padding: 24, borderColor: "rgba(201,169,110,0.2)", background: "rgba(201,169,110,0.04)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div>
                <div style={{ fontSize: 12, color: "var(--silver)", fontFamily: "Syne", letterSpacing: "0.06em" }}>MARCH {selected}</div>
                <div className="font-display" style={{ fontSize: 20, color: "var(--cream)" }}>
                  {selected === 11 ? "Today · Tuesday" : plannedDates.includes(selected) ? "Outfit Planned" : "No outfit planned"}
                </div>
              </div>
              {plannedDates.includes(selected) && <span className="tag tag-gold">✓ Planned</span>}
            </div>

            {plannedDates.includes(selected) ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {["Silk Black Shirt", "Charcoal Trousers", "Chelsea Boots"].map((item, i) => {
                  const wi = wardrobeItems.find(w => w.name === item);
                  return (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", background: "var(--ash)", borderRadius: 10 }}>
                      <span style={{ fontSize: 18 }}>{wi?.emoji}</span>
                      <span style={{ fontSize: 13, color: "var(--cream)" }}>{item}</span>
                    </div>
                  );
                })}
                <button className="btn-outline" style={{ marginTop: 8, padding: "10px", borderRadius: 10, fontSize: 13 }}>Change Outfit</button>
              </div>
            ) : (
              <button className="btn-gold" style={{ width: "100%", padding: "12px", borderRadius: 10, fontSize: 13 }}>+ Plan an Outfit</button>
            )}
          </div>

          {/* Upcoming */}
          <div className="card" style={{ padding: 24 }}>
            <h3 className="font-ui" style={{ fontSize: 13, fontWeight: 600, color: "var(--silver)", marginBottom: 16, letterSpacing: "0.06em" }}>UPCOMING EVENTS</h3>
            {[
              { date: "Mar 14", event: "Client Meeting", outfit: "Power Suit" },
              { date: "Mar 18", event: "Birthday Party", outfit: "Night Mode" },
              { date: "Mar 22", event: "Casual Brunch", outfit: "Street Ready" },
            ].map((ev, i) => (
              <div key={i} style={{ display: "flex", gap: 12, padding: "12px 0", borderBottom: i < 2 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
                <div style={{ fontSize: 12, color: "var(--gold)", fontFamily: "Syne", minWidth: 48, paddingTop: 2 }}>{ev.date}</div>
                <div>
                  <div style={{ fontSize: 13, color: "var(--cream)" }}>{ev.event}</div>
                  <div style={{ fontSize: 11, color: "var(--silver)", marginTop: 2 }}>{ev.outfit}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ===================== ANALYTICS =====================
function Analytics() {
  const sorted = [...wardrobeItems].sort((a, b) => b.worn - a.worn);
  const totalWorn = wardrobeItems.reduce((a, b) => a + b.worn, 0);

  const colorData = [
    { color: "#111111", name: "Black", count: 4 },
    { color: "#FFFFFF", name: "White", count: 2 },
    { color: "#C4A882", name: "Beige", count: 2 },
    { color: "#3D3D3D", name: "Charcoal", count: 2 },
    { color: "#1a2744", name: "Navy", count: 1 },
    { color: "#9E9E9E", name: "Grey", count: 1 },
  ];

  return (
    <div style={{ padding: "32px", overflow: "auto", flex: 1 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 className="font-display" style={{ fontSize: 42, fontWeight: 300, color: "var(--cream)" }}>Wardrobe <em style={{ color: "var(--gold)" }}>Analytics</em></h1>
        <p style={{ color: "var(--silver)", fontSize: 14, marginTop: 4 }}>Understand your style patterns</p>
      </div>

      {/* Top Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16, marginBottom: 32 }}>
        {[
          { label: "Total Items", value: wardrobeItems.length, icon: "grid" },
          { label: "Total Wears", value: totalWorn, icon: "star" },
          { label: "Avg Cost/Wear", value: "₹47", icon: "chart" },
          { label: "Sustainability", value: "A+", icon: "sun" },
        ].map((s, i) => (
          <div key={i} className="stat-card" style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(201,169,110,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon name={s.icon} size={18} color="var(--gold)" />
            </div>
            <div>
              <div className="font-display" style={{ fontSize: 26, color: "var(--cream)", lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: 11, color: "var(--silver)", marginTop: 2 }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 24 }}>
        {/* Most Worn */}
        <div className="card" style={{ padding: 24 }}>
          <h3 className="font-ui" style={{ fontSize: 13, fontWeight: 600, color: "var(--silver)", marginBottom: 20, letterSpacing: "0.06em" }}>MOST WORN ITEMS</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {sorted.slice(0, 5).map((item, i) => (
              <div key={item.id}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 14 }}>{item.emoji}</span>
                    <span style={{ fontSize: 13, color: "var(--cream)" }}>{item.name}</span>
                  </div>
                  <span style={{ fontSize: 12, color: "var(--gold)", fontFamily: "Syne" }}>{item.worn}x</span>
                </div>
                <div className="score-bar-bg">
                  <div className="score-bar-fill" style={{ width: `${(item.worn / sorted[0].worn) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Color Palette */}
        <div className="card" style={{ padding: 24 }}>
          <h3 className="font-ui" style={{ fontSize: 13, fontWeight: 600, color: "var(--silver)", marginBottom: 20, letterSpacing: "0.06em" }}>YOUR COLOR PALETTE</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {colorData.map(c => (
              <div key={c.name} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: c.color, border: "1px solid rgba(255,255,255,0.1)", flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                    <span style={{ fontSize: 13, color: "var(--cream)" }}>{c.name}</span>
                    <span style={{ fontSize: 11, color: "var(--silver)" }}>{c.count} items</span>
                  </div>
                  <div className="score-bar-bg">
                    <div className="score-bar-fill" style={{ width: `${(c.count / 4) * 100}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sustainability Card */}
      <div className="card" style={{ padding: 28, background: "linear-gradient(135deg, rgba(100,196,130,0.06), var(--charcoal))", borderColor: "rgba(100,196,130,0.2)" }}>
        <div style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>
          <div>
            <span className="tag tag-green" style={{ marginBottom: 12, display: "inline-flex" }}>🌿 Sustainability Report</span>
            <h3 className="font-display" style={{ fontSize: 28, color: "var(--cream)", marginBottom: 8, fontWeight: 400 }}>
              You're in the <em style={{ color: "#64C482" }}>top 12%</em> of sustainable dressers
            </h3>
            <p style={{ fontSize: 14, color: "var(--silver)", lineHeight: 1.7, maxWidth: 600 }}>
              Your average cost-per-wear of ₹47 and 98% wardrobe utilization rate means you're getting maximum value from every piece. Keep it up — you're already choosing quality over quantity!
            </p>
          </div>
          <div style={{ textAlign: "center", flexShrink: 0 }}>
            <div className="font-display" style={{ fontSize: 64, color: "#64C482", lineHeight: 1 }}>A+</div>
            <div style={{ fontSize: 12, color: "var(--silver)" }}>Eco Score</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ===================== UPLOAD PAGE =====================
function Upload() {
  const [dragging, setDragging] = useState(false);
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState("");
  const [processing, setProcessing] = useState(false);
  const [done, setDone] = useState(false);

  const mockProcess = () => {
    setProcessing(true);
    setTimeout(() => { setProcessing(false); setDone(true); }, 2000);
  };

  return (
    <div style={{ padding: "32px", overflow: "auto", flex: 1, maxWidth: 700 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 className="font-display" style={{ fontSize: 42, fontWeight: 300, color: "var(--cream)" }}>Upload <em style={{ color: "var(--gold)" }}>Clothes</em></h1>
        <p style={{ color: "var(--silver)", fontSize: 14, marginTop: 4 }}>Add items to your digital wardrobe</p>
      </div>

      {/* Steps */}
      <div style={{ display: "flex", gap: 0, marginBottom: 32 }}>
        {["Upload Photo", "AI Tagging", "Review & Save"].map((s, i) => (
          <div key={i} style={{ flex: 1, display: "flex", alignItems: "center" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
              <div style={{ width: 32, height: 32, borderRadius: "50%", border: "2px solid", borderColor: step > i ? "var(--gold)" : step === i + 1 ? "var(--gold)" : "rgba(255,255,255,0.1)", background: step > i ? "var(--gold)" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 6, transition: "all 0.3s" }}>
                {step > i ? <Icon name="check" size={14} color="var(--obsidian)" /> : <span style={{ fontSize: 12, color: step === i + 1 ? "var(--gold)" : "var(--smoke)" }}>{i + 1}</span>}
              </div>
              <span style={{ fontSize: 11, color: step === i + 1 ? "var(--cream)" : "var(--smoke)", fontFamily: "Syne", textAlign: "center" }}>{s}</span>
            </div>
            {i < 2 && <div style={{ height: 2, flex: 1, background: step > i + 1 ? "var(--gold)" : "rgba(255,255,255,0.08)", margin: "0 4px 20px" }} />}
          </div>
        ))}
      </div>

      {done ? (
        <div style={{ textAlign: "center", padding: "60px 0" }}>
          <div style={{ fontSize: 60, marginBottom: 20 }}>✅</div>
          <h2 className="font-display" style={{ fontSize: 32, color: "var(--cream)", marginBottom: 12 }}>Item Added!</h2>
          <p style={{ color: "var(--silver)", marginBottom: 28 }}>AI detected: Black Silk Shirt · Formal · All Season</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <button className="btn-gold" style={{ padding: "14px 28px", borderRadius: 12, fontSize: 14 }} onClick={() => { setStep(1); setDone(false); setCategory(""); }}>Add Another</button>
            <button className="btn-outline" style={{ padding: "14px 28px", borderRadius: 12, fontSize: 14 }}>View Wardrobe</button>
          </div>
        </div>
      ) : (
        <>
          {/* Drop Zone */}
          <div
            onDragOver={e => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={e => { e.preventDefault(); setDragging(false); setStep(2); setTimeout(() => setStep(3), 800); }}
            onClick={() => { if (step === 1) { setStep(2); setTimeout(() => setStep(3), 800); } }}
            style={{
              border: `2px dashed ${dragging ? "var(--gold)" : "rgba(201,169,110,0.25)"}`,
              borderRadius: 20,
              padding: "60px 40px",
              textAlign: "center",
              cursor: "pointer",
              background: dragging ? "rgba(201,169,110,0.06)" : "rgba(255,255,255,0.01)",
              transition: "all 0.3s",
              marginBottom: 24,
            }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>📸</div>
            <h3 className="font-ui" style={{ fontSize: 18, fontWeight: 600, color: "var(--cream)", marginBottom: 8 }}>Drop your clothing photo here</h3>
            <p style={{ fontSize: 13, color: "var(--silver)", marginBottom: 20 }}>PNG, JPG up to 10MB · Click to browse</p>
            <span className="tag tag-gold">AI will auto-detect category, color & style</span>
          </div>

          {/* Manual Form */}
          {step >= 3 && (
            <div className="card" style={{ padding: 28, animation: "fadeUp 0.4s ease" }}>
              <h3 className="font-ui" style={{ fontSize: 14, fontWeight: 600, color: "var(--gold)", marginBottom: 20, letterSpacing: "0.06em" }}>
                ✦ AI DETECTED — REVIEW & CONFIRM
              </h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
                {[
                  { label: "Item Name", value: "Silk Black Shirt", placeholder: "e.g. Navy Blazer" },
                  { label: "Brand", value: "Zara", placeholder: "Optional" },
                ].map(f => (
                  <div key={f.label}>
                    <label style={{ fontSize: 12, color: "var(--silver)", fontFamily: "Syne", letterSpacing: "0.06em", marginBottom: 8, display: "block" }}>{f.label}</label>
                    <input className="input-dark" defaultValue={f.value} placeholder={f.placeholder} style={{ width: "100%", padding: "12px 14px", fontSize: 13 }} />
                  </div>
                ))}
                {[{ label: "Category", options: ["Tops", "Bottoms", "Outerwear", "Shoes", "Accessories"] }, { label: "Style", options: ["Casual", "Formal", "Street", "Athleisure"] }, { label: "Season", options: ["All", "Summer", "Winter", "Spring", "Autumn"] }].map(f => (
                  <div key={f.label}>
                    <label style={{ fontSize: 12, color: "var(--silver)", fontFamily: "Syne", letterSpacing: "0.06em", marginBottom: 8, display: "block" }}>{f.label}</label>
                    <select className="input-dark" style={{ width: "100%", padding: "12px 14px", fontSize: 13 }}>
                      {f.options.map(o => <option key={o} value={o}>{o}</option>)}
                    </select>
                  </div>
                ))}
              </div>

              {/* AI Tags */}
              <div style={{ marginBottom: 20 }}>
                <label style={{ fontSize: 12, color: "var(--silver)", fontFamily: "Syne", letterSpacing: "0.06em", marginBottom: 8, display: "block" }}>AI DETECTED TAGS</label>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {["Formal", "Black", "Silk", "Slim Fit", "Work-Ready", "Versatile"].map(tag => (
                    <span key={tag} className="tag tag-gold">{tag}</span>
                  ))}
                </div>
              </div>

              <button className="btn-gold" style={{ width: "100%", padding: "14px", borderRadius: 12, fontSize: 14 }} onClick={mockProcess}>
                {processing ? <span style={{ display: "flex", alignItems: "center", gap: 8, justifyContent: "center" }}><div className="loader animate-spin" />Processing...</span> : "✦ Save to Wardrobe"}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

// ===================== SETTINGS =====================
function Settings() {
  const [bodyType, setBodyType] = useState("Athletic");
  const [skinTone, setSkinTone] = useState("Warm");
  const [style, setStyle] = useState(["Minimal", "Smart-Casual"]);

  const toggleStyle = (s) => setStyle(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);

  return (
    <div style={{ padding: "32px", overflow: "auto", flex: 1, maxWidth: 680 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 className="font-display" style={{ fontSize: 42, fontWeight: 300, color: "var(--cream)" }}>Profile <em style={{ color: "var(--gold)" }}>Settings</em></h1>
        <p style={{ color: "var(--silver)", fontSize: 14, marginTop: 4 }}>Personalize AI recommendations</p>
      </div>

      {/* Profile Card */}
      <div className="card" style={{ padding: 28, marginBottom: 20, display: "flex", gap: 20, alignItems: "center" }}>
        <div style={{ width: 72, height: 72, borderRadius: "50%", background: "linear-gradient(135deg, var(--gold-dark), var(--gold))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, flexShrink: 0 }}>A</div>
        <div>
          <h2 className="font-ui" style={{ fontSize: 18, fontWeight: 600, color: "var(--cream)" }}>Alex Chen</h2>
          <p style={{ fontSize: 14, color: "var(--silver)" }}>alex@example.com</p>
          <span className="tag tag-gold" style={{ marginTop: 8, display: "inline-flex" }}>Pro Member</span>
        </div>
        <button className="btn-outline" style={{ marginLeft: "auto", padding: "10px 18px", borderRadius: 10, fontSize: 13 }}>Edit Profile</button>
      </div>

      {/* Body Type */}
      <div className="card" style={{ padding: 24, marginBottom: 16 }}>
        <h3 className="font-ui" style={{ fontSize: 13, fontWeight: 600, color: "var(--silver)", marginBottom: 16, letterSpacing: "0.06em" }}>BODY TYPE</h3>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {["Slim", "Athletic", "Average", "Broad", "Petite", "Plus"].map(b => (
            <button key={b} onClick={() => setBodyType(b)} style={{ padding: "10px 18px", borderRadius: 10, fontSize: 13, cursor: "pointer", fontFamily: "DM Sans", transition: "all 0.2s", border: "1px solid", borderColor: bodyType === b ? "var(--gold)" : "rgba(255,255,255,0.08)", background: bodyType === b ? "rgba(201,169,110,0.1)" : "var(--ash)", color: bodyType === b ? "var(--gold)" : "var(--silver)" }}>
              {b}
            </button>
          ))}
        </div>
      </div>

      {/* Skin Tone */}
      <div className="card" style={{ padding: 24, marginBottom: 16 }}>
        <h3 className="font-ui" style={{ fontSize: 13, fontWeight: 600, color: "var(--silver)", marginBottom: 16, letterSpacing: "0.06em" }}>SKIN TONE</h3>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {[
            { name: "Warm", color: "#C4884A" },
            { name: "Cool", color: "#9BA8C4" },
            { name: "Neutral", color: "#B8956A" },
            { name: "Deep Warm", color: "#6B3A2A" },
            { name: "Deep Cool", color: "#3A3550" },
          ].map(t => (
            <div key={t.name} onClick={() => setSkinTone(t.name)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 10, cursor: "pointer", border: "1px solid", borderColor: skinTone === t.name ? "var(--gold)" : "rgba(255,255,255,0.08)", background: skinTone === t.name ? "rgba(201,169,110,0.08)" : "var(--ash)", transition: "all 0.2s" }}>
              <div style={{ width: 20, height: 20, borderRadius: "50%", background: t.color }} />
              <span style={{ fontSize: 13, color: skinTone === t.name ? "var(--gold)" : "var(--silver)" }}>{t.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Style Preferences */}
      <div className="card" style={{ padding: 24, marginBottom: 16 }}>
        <h3 className="font-ui" style={{ fontSize: 13, fontWeight: 600, color: "var(--silver)", marginBottom: 16, letterSpacing: "0.06em" }}>STYLE PREFERENCES</h3>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {["Minimal", "Smart-Casual", "Streetwear", "Luxury", "Bohemian", "Preppy", "Athletic", "Vintage"].map(s => (
            <button key={s} onClick={() => toggleStyle(s)} style={{ padding: "10px 16px", borderRadius: 10, fontSize: 13, cursor: "pointer", fontFamily: "DM Sans", transition: "all 0.2s", border: "1px solid", borderColor: style.includes(s) ? "var(--gold)" : "rgba(255,255,255,0.08)", background: style.includes(s) ? "rgba(201,169,110,0.1)" : "var(--ash)", color: style.includes(s) ? "var(--gold)" : "var(--silver)" }}>
              {style.includes(s) ? "✓ " : ""}{s}
            </button>
          ))}
        </div>
      </div>

      <button className="btn-gold" style={{ width: "100%", padding: "16px", borderRadius: 14, fontSize: 14 }}>Save Preferences</button>
    </div>
  );
}

// ===================== APP SHELL =====================
function AppShell({ onBack }) {
  const [active, setActive] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);

  const pages = {
    dashboard: <Dashboard setActive={setActive} />,
    wardrobe: <Wardrobe />,
    generator: <OutfitGenerator />,
    chat: <AIChat />,
    planner: <Planner />,
    analytics: <Analytics />,
    upload: <Upload />,
    settings: <Settings />,
  };

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      <Sidebar active={active} setActive={setActive} collapsed={collapsed} setCollapsed={setCollapsed} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Top bar */}
        <div style={{ padding: "16px 32px", borderBottom: "1px solid rgba(255,255,255,0.05)", display: "flex", alignItems: "center", justifyContent: "space-between", background: "var(--ink)", flexShrink: 0 }}>
          <button className="btn-ghost" style={{ fontSize: 13, display: "flex", alignItems: "center", gap: 6 }} onClick={onBack}>
            ← Back to Home
          </button>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <span className="tag tag-gold" style={{ fontSize: 10 }}>32°C Chennai ☀️</span>
            <button className="btn-outline" style={{ padding: "8px 16px", borderRadius: 10, fontSize: 12, display: "flex", alignItems: "center", gap: 6 }} onClick={() => setActive("chat")}>
              <Icon name="sparkles" size={14} color="var(--gold)" /> Ask AI Stylist
            </button>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg, var(--gold-dark), var(--gold))", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: 16 }}>A</div>
          </div>
        </div>
        {/* Page content */}
        <div style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column" }}>
          {pages[active]}
        </div>
      </div>
    </div>
  );
}

// ===================== ROOT =====================
export default function ClosetAI() {
  const [page, setPage] = useState("landing");

  return (
    <div className="grain">
      <style>{styles}</style>
      {page === "landing" ? (
        <LandingPage onEnter={() => setPage("app")} />
      ) : (
        <AppShell onBack={() => setPage("landing")} />
      )}
    </div>
  );
}
