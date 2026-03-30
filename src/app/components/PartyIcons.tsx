interface IconProps {
  className?: string;
}

export function BirthdayIcon({ className = "w-16 h-16" }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Cake layers */}
      <rect x="12" y="40" width="40" height="12" rx="2" fill="#E91E63"/>
      <rect x="16" y="28" width="32" height="12" rx="2" fill="#EC407A"/>
      <rect x="20" y="16" width="24" height="12" rx="2" fill="#F06292"/>
      
      {/* Frosting */}
      <path d="M12 40 Q17 36 22 40 Q27 36 32 40 Q37 36 42 40 Q47 36 52 40 L52 42 L12 42 Z" fill="#FCE4EC"/>
      <path d="M16 28 Q21 24 26 28 Q31 24 36 28 Q41 24 48 28 L48 30 L16 30 Z" fill="#FCE4EC"/>
      
      {/* Candles */}
      <rect x="26" y="8" width="3" height="8" rx="1" fill="#FFB74D"/>
      <rect x="35" y="8" width="3" height="8" rx="1" fill="#FFB74D"/>
      
      {/* Flames */}
      <ellipse cx="27.5" cy="7" rx="2" ry="3" fill="#FFF176"/>
      <ellipse cx="36.5" cy="7" rx="2" ry="3" fill="#FFF176"/>
      
      {/* Sparkles */}
      <circle cx="10" cy="14" r="1.5" fill="#E91E63" opacity="0.6"/>
      <circle cx="54" cy="20" r="1.5" fill="#E91E63" opacity="0.6"/>
      <circle cx="8" cy="32" r="1" fill="#E91E63" opacity="0.6"/>
      <circle cx="56" cy="36" r="1" fill="#E91E63" opacity="0.6"/>
    </svg>
  );
}

export function WeddingIcon({ className = "w-16 h-16" }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Two intertwined hearts */}
      {/* Left heart */}
      <path d="M22 28 Q12 18 12 14 Q12 8 17 8 Q21 8 25 12 Q29 8 33 8 Q38 8 38 14 Q38 18 28 28 L22 28 Z" fill="#E91E63"/>
      <path d="M22 28 Q12 18 12 14 Q12 8 17 8 Q21 8 25 12 L25 28 L22 28 Z" fill="#EC407A"/>
      
      {/* Right heart */}
      <path d="M36 28 Q26 18 26 14 Q26 8 31 8 Q35 8 39 12 Q43 8 47 8 Q52 8 52 14 Q52 18 42 28 L36 28 Z" fill="#E91E63"/>
      <path d="M36 28 Q26 18 26 14 Q26 8 31 8 Q35 8 39 12 L39 28 L36 28 Z" fill="#EC407A"/>
      
      {/* Wedding rings */}
      <g transform="translate(16, 30)">
        {/* Left ring */}
        <circle cx="10" cy="12" r="8" fill="none" stroke="#F06292" strokeWidth="3"/>
        <circle cx="10" cy="12" r="8" fill="none" stroke="#FCE4EC" strokeWidth="1.5"/>
        
        {/* Right ring - overlapping */}
        <circle cx="22" cy="12" r="8" fill="none" stroke="#F06292" strokeWidth="3"/>
        <circle cx="22" cy="12" r="8" fill="none" stroke="#FCE4EC" strokeWidth="1.5"/>
        
        {/* Diamonds on rings */}
        <circle cx="10" cy="4" r="2" fill="#E91E63"/>
        <circle cx="22" cy="4" r="2" fill="#E91E63"/>
      </g>
      
      {/* Sparkles */}
      <path d="M8 24 L9 26 L11 27 L9 28 L8 30 L7 28 L5 27 L7 26 Z" fill="#E91E63"/>
      <path d="M54 24 L55 26 L57 27 L55 28 L54 30 L53 28 L51 27 L53 26 Z" fill="#E91E63"/>
      <circle cx="12" cy="48" r="1.5" fill="#E91E63" opacity="0.6"/>
      <circle cx="52" cy="48" r="1.5" fill="#E91E63" opacity="0.6"/>
    </svg>
  );
}

export function BabyShowerIcon({ className = "w-16 h-16" }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Baby bottle */}
      <g transform="translate(12, 8)">
        {/* Bottle cap/nipple */}
        <rect x="15" y="0" width="10" height="4" rx="2" fill="#E91E63"/>
        <rect x="16" y="3" width="8" height="3" rx="1.5" fill="#EC407A"/>
        
        {/* Bottle body */}
        <path d="M14 6 L14 36 Q14 40 20 40 Q26 40 26 36 L26 6 Z" fill="#F8BBD0"/>
        <path d="M14 6 L14 36 Q14 40 20 40 L20 6 Z" fill="#FCE4EC"/>
        
        {/* Milk level */}
        <rect x="15" y="12" width="10" height="20" rx="1" fill="#FFFFFF" opacity="0.6"/>
        
        {/* Measurement marks */}
        <line x1="14" y1="15" x2="12" y2="15" stroke="#E91E63" strokeWidth="1"/>
        <line x1="14" y1="22" x2="12" y2="22" stroke="#E91E63" strokeWidth="1"/>
        <line x1="14" y1="29" x2="12" y2="29" stroke="#E91E63" strokeWidth="1"/>
        
        {/* Bottle shine */}
        <ellipse cx="18" cy="14" rx="2" ry="6" fill="#FFFFFF" opacity="0.4"/>
      </g>
      
      {/* Pacifier */}
      <g transform="translate(36, 22)">
        {/* Pacifier shield */}
        <ellipse cx="8" cy="8" rx="10" ry="7" fill="#E91E63"/>
        <ellipse cx="8" cy="8" rx="8" ry="5.5" fill="#FCE4EC"/>
        
        {/* Pacifier nipple */}
        <circle cx="8" cy="8" r="3" fill="#F06292"/>
        
        {/* Handle */}
        <circle cx="8" cy="8" r="6" fill="none" stroke="#EC407A" strokeWidth="2"/>
        <path d="M2 8 Q2 12 8 12 Q14 12 14 8" fill="none" stroke="#EC407A" strokeWidth="2"/>
      </g>
      
      {/* Hearts decoration */}
      <path d="M8 14 Q8 12 10 12 Q11 12 11.5 13 Q12 12 13 12 Q15 12 15 14 Q15 16 11.5 18 Q8 16 8 14 Z" fill="#E91E63" opacity="0.5"/>
      <path d="M50 38 Q50 36 52 36 Q53 36 53.5 37 Q54 36 55 36 Q57 36 57 38 Q57 40 53.5 42 Q50 40 50 38 Z" fill="#E91E63" opacity="0.5"/>
      
      {/* Stars */}
      <circle cx="10" cy="48" r="1.5" fill="#E91E63" opacity="0.6"/>
      <circle cx="54" cy="14" r="1.5" fill="#E91E63" opacity="0.6"/>
    </svg>
  );
}

export function AnniversaryIcon({ className = "w-16 h-16" }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Large heart */}
      <path d="M32 52 Q14 38 14 24 Q14 16 20 16 Q26 16 32 22 Q38 16 44 16 Q50 16 50 24 Q50 38 32 52 Z" fill="#E91E63"/>
      <path d="M32 52 Q14 38 14 24 Q14 16 20 16 Q26 16 32 22 L32 52 Z" fill="#EC407A"/>
      
      {/* Highlight */}
      <ellipse cx="24" cy="22" rx="4" ry="6" fill="#F8BBD0" opacity="0.5"/>
      
      {/* Ribbon */}
      <rect x="28" y="26" width="8" height="3" rx="1.5" fill="#FCE4EC"/>
      <path d="M28 29 L26 34 L28 32 L30 34 Z" fill="#F8BBD0"/>
      <path d="M36 29 L38 34 L36 32 L34 34 Z" fill="#F8BBD0"/>
      
      {/* Sparkles around */}
      <path d="M12 14 L13 16 L15 17 L13 18 L12 20 L11 18 L9 17 L11 16 Z" fill="#E91E63"/>
      <path d="M50 12 L51 14 L53 15 L51 16 L50 18 L49 16 L47 15 L49 14 Z" fill="#E91E63"/>
      <circle cx="18" cy="48" r="1.5" fill="#E91E63" opacity="0.6"/>
      <circle cx="46" cy="46" r="1.5" fill="#E91E63" opacity="0.6"/>
    </svg>
  );
}

export function GraduationIcon({ className = "w-16 h-16" }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Cap top */}
      <path d="M8 28 L32 18 L56 28 L32 38 Z" fill="#E91E63"/>
      <path d="M8 28 L32 18 L32 38 Z" fill="#EC407A"/>
      
      {/* Cap base */}
      <path d="M20 32 L20 42 Q20 46 32 48 Q44 46 44 42 L44 32" fill="#F06292"/>
      <ellipse cx="32" cy="32" rx="12" ry="3" fill="#E91E63"/>
      
      {/* Tassel */}
      <rect x="31" y="12" width="2" height="6" fill="#C2185B"/>
      <circle cx="32" cy="12" r="2" fill="#E91E63"/>
      
      {/* Tassel strings */}
      <line x1="30" y1="18" x2="28" y2="22" stroke="#C2185B" strokeWidth="1"/>
      <line x1="32" y1="18" x2="32" y2="23" stroke="#C2185B" strokeWidth="1"/>
      <line x1="34" y1="18" x2="36" y2="22" stroke="#C2185B" strokeWidth="1"/>
      
      {/* Stars */}
      <path d="M10 48 L11 50 L13 51 L11 52 L10 54 L9 52 L7 51 L9 50 Z" fill="#E91E63"/>
      <path d="M52 46 L53 48 L55 49 L53 50 L52 52 L51 50 L49 49 L51 48 Z" fill="#E91E63"/>
      <circle cx="16" cy="16" r="1.5" fill="#E91E63" opacity="0.6"/>
      <circle cx="48" cy="14" r="1.5" fill="#E91E63" opacity="0.6"/>
    </svg>
  );
}

export function OtherCelebrationIcon({ className = "w-16 h-16" }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Balloons */}
      {/* Left balloon */}
      <ellipse cx="20" cy="20" rx="10" ry="12" fill="#E91E63"/>
      <ellipse cx="18" cy="18" rx="3" ry="5" fill="#F8BBD0" opacity="0.5"/>
      <line x1="20" y1="32" x2="18" y2="48" stroke="#C2185B" strokeWidth="1.5"/>
      
      {/* Middle balloon */}
      <ellipse cx="32" cy="14" rx="10" ry="12" fill="#EC407A"/>
      <ellipse cx="30" cy="12" rx="3" ry="5" fill="#FCE4EC" opacity="0.5"/>
      <line x1="32" y1="26" x2="30" y2="48" stroke="#C2185B" strokeWidth="1.5"/>
      
      {/* Right balloon */}
      <ellipse cx="44" cy="20" rx="10" ry="12" fill="#F06292"/>
      <ellipse cx="42" cy="18" rx="3" ry="5" fill="#FFFFFF" opacity="0.5"/>
      <line x1="44" y1="32" x2="42" y2="48" stroke="#C2185B" strokeWidth="1.5"/>
      
      {/* Gift box */}
      <g transform="translate(20, 40)">
        {/* Box body */}
        <rect x="0" y="8" width="24" height="16" rx="2" fill="#E91E63"/>
        <rect x="0" y="8" width="12" height="16" rx="2" fill="#EC407A"/>
        
        {/* Ribbon vertical */}
        <rect x="10" y="8" width="4" height="16" fill="#FCE4EC"/>
        
        {/* Ribbon horizontal */}
        <rect x="0" y="13" width="24" height="4" fill="#FCE4EC"/>
        
        {/* Bow */}
        <ellipse cx="8" cy="6" rx="4" ry="3" fill="##F8BBD0"/>
        <ellipse cx="16" cy="6" rx="4" ry="3" fill="#F8BBD0"/>
        <circle cx="12" cy="6" r="2.5" fill="#FCE4EC"/>
        
        {/* Bow ribbons */}
        <path d="M4 6 L2 2" stroke="#F8BBD0" strokeWidth="2" strokeLinecap="round"/>
        <path d="M20 6 L22 2" stroke="#F8BBD0" strokeWidth="2" strokeLinecap="round"/>
      </g>
      
      {/* Confetti pieces */}
      <circle cx="10" cy="36" r="1.5" fill="#F06292"/>
      <circle cx="54" cy="30" r="1.5" fill="#E91E63"/>
      <rect x="8" y="28" width="3" height="4" rx="0.5" fill="#EC407A" transform="rotate(20 9.5 30)"/>
      <rect x="52" y="40" width="3" height="4" rx="0.5" fill="#F8BBD0" transform="rotate(-30 53.5 42)"/>
      
      {/* Stars */}
      <path d="M6 48 L7 50 L9 51 L7 52 L6 54 L5 52 L3 51 L5 50 Z" fill="#E91E63"/>
      <path d="M56 24 L57 26 L59 27 L57 28 L56 30 L55 28 L53 27 L55 26 Z" fill="#E91E63"/>
    </svg>
  );
}

export function EventIcon({ className = "w-16 h-16" }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Stage/podium */}
      <rect x="16" y="38" width="32" height="18" rx="2" fill="#E91E63"/>
      <rect x="16" y="38" width="16" height="18" rx="2" fill="#EC407A"/>
      
      {/* Stage curtain top */}
      <rect x="14" y="34" width="36" height="4" rx="2" fill="#F06292"/>
      
      {/* Microphone stand */}
      <rect x="30" y="20" width="3" height="18" fill="#C2185B"/>
      <circle cx="31.5" cy="18" r="4" fill="#E91E63"/>
      <ellipse cx="31.5" cy="18" rx="2.5" ry="3" fill="#F8BBD0"/>
      
      {/* People/audience silhouettes */}
      <g opacity="0.6">
        {/* Person 1 */}
        <circle cx="12" cy="50" r="3" fill="#FCE4EC"/>
        <path d="M9 53 L9 58 L15 58 L15 53 Q15 50 12 50 Q9 50 9 53 Z" fill="#FCE4EC"/>
        
        {/* Person 2 */}
        <circle cx="52" cy="50" r="3" fill="#FCE4EC"/>
        <path d="M49 53 L49 58 L55 58 L55 53 Q55 50 52 50 Q49 50 49 53 Z" fill="#FCE4EC"/>
      </g>
      
      {/* Spotlights */}
      <path d="M20 10 L16 34" stroke="#F8BBD0" strokeWidth="6" opacity="0.3"/>
      <path d="M44 10 L48 34" stroke="#F8BBD0" strokeWidth="6" opacity="0.3"/>
      
      {/* Light sources */}
      <circle cx="20" cy="10" r="3" fill="#E91E63"/>
      <circle cx="44" cy="10" r="3" fill="#E91E63"/>
      
      {/* Stars/sparkles */}
      <path d="M8 16 L9 18 L11 19 L9 20 L8 22 L7 20 L5 19 L7 18 Z" fill="#E91E63"/>
      <path d="M54 14 L55 16 L57 17 L55 18 L54 20 L53 18 L51 17 L53 16 Z" fill="#E91E63"/>
      <circle cx="32" cy="8" r="1.5" fill="#E91E63" opacity="0.6"/>
    </svg>
  );
}

export function BacheloretteIcon({ className = "w-16 h-16" }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Bride silhouette with veil */}
      <g transform="translate(16, 8)">
        {/* Veil/tulle */}
        <path d="M8 8 Q4 12 2 18 L2 28 Q10 32 16 32 Q22 32 30 28 L30 18 Q28 12 24 8 Z" fill="#FCE4EC" opacity="0.8"/>
        <path d="M8 8 Q6 12 6 18 L6 28 Q12 30 16 30 Q20 30 26 28 L26 18 Q26 12 24 8 Z" fill="#F8BBD0" opacity="0.6"/>
        
        {/* Head */}
        <circle cx="16" cy="14" r="6" fill="#E91E63"/>
        
        {/* Hair bun */}
        <circle cx="16" cy="9" r="4" fill="#EC407A"/>
        
        {/* Flower in hair */}
        <circle cx="20" cy="10" r="2.5" fill="#FFFFFF"/>
        <circle cx="20" cy="10" r="1" fill="#F8BBD0"/>
        
        {/* Body/dress top */}
        <path d="M10 20 L10 26 Q10 28 16 28 Q22 28 22 26 L22 20 Z" fill="#E91E63"/>
      </g>
      
      {/* Champagne glass with bubbles */}
      <g transform="translate(42, 16)">
        {/* Glass */}
        <path d="M6 0 L4 8 L8 8 Z" fill="#F8BBD0"/>
        <rect x="5" y="8" width="2" height="6" fill="#EC407A"/>
        <ellipse cx="6" cy="14" rx="2.5" ry="0.8" fill="#E91E63"/>
        
        {/* Bubbles rising */}
        <circle cx="5" cy="5" r="0.6" fill="#FFFFFF" opacity="0.8"/>
        <circle cx="7" cy="3" r="0.5" fill="#FFFFFF" opacity="0.8"/>
        <circle cx="6" cy="6" r="0.4" fill="#FFFFFF" opacity="0.8"/>
        
        {/* Sparkles near glass */}
        <circle cx="2" cy="4" r="0.5" fill="#E91E63" opacity="0.6"/>
        <circle cx="10" cy="6" r="0.5" fill="#E91E63" opacity="0.6"/>
      </g>
      
      {/* Diamond ring */}
      <g transform="translate(8, 38)">
        {/* Ring band */}
        <circle cx="8" cy="8" r="6" fill="none" stroke="#E91E63" strokeWidth="2.5"/>
        <circle cx="8" cy="8" r="6" fill="none" stroke="#F8BBD0" strokeWidth="1"/>
        
        {/* Diamond */}
        <path d="M8 0 L11 3 L8 8 L5 3 Z" fill="#E91E63"/>
        <path d="M8 0 L9.5 3 L8 8 L6.5 3 Z" fill="#EC407A"/>
        
        {/* Sparkles on diamond */}
        <circle cx="8" cy="2" r="0.6" fill="#FFFFFF"/>
        <path d="M6 1 L6.5 2 L7 1.5" stroke="#FFFFFF" strokeWidth="0.5" strokeLinecap="round"/>
        <path d="M10 1 L9.5 2 L9 1.5" stroke="#FFFFFF" strokeWidth="0.5" strokeLinecap="round"/>
      </g>
      
      {/* Party balloons */}
      <g transform="translate(44, 36)">
        {/* Small balloon 1 */}
        <ellipse cx="4" cy="6" rx="3.5" ry="4" fill="#F06292"/>
        <ellipse cx="3" cy="5" rx="1" ry="1.5" fill="#FCE4EC" opacity="0.5"/>
        <line x1="4" y1="10" x2="3" y2="14" stroke="#C2185B" strokeWidth="0.8"/>
        
        {/* Small balloon 2 */}
        <ellipse cx="10" cy="4" rx="3.5" ry="4" fill="#E91E63"/>
        <ellipse cx="9" cy="3" rx="1" ry="1.5" fill="#F8BBD0" opacity="0.5"/>
        <line x1="10" y1="8" x2="9" y2="14" stroke="#C2185B" strokeWidth="0.8"/>
      </g>
      
      {/* Hearts decoration */}
      <path d="M12 52 Q12 50 14 50 Q15 50 15.5 51 Q16 50 17 50 Q19 50 19 52 Q19 54 15.5 56 Q12 54 12 52 Z" fill="#F06292" opacity="0.6"/>
      <path d="M48 52 Q48 50 50 50 Q51 50 51.5 51 Q52 50 53 50 Q55 50 55 52 Q55 54 51.5 56 Q48 54 48 52 Z" fill="#F06292" opacity="0.6"/>
      
      {/* Confetti/stars */}
      <circle cx="6" cy="28" r="1" fill="#E91E63" opacity="0.6"/>
      <circle cx="56" cy="24" r="1" fill="#E91E63" opacity="0.6"/>
      <path d="M28 6 L29 8 L31 9 L29 10 L28 12 L27 10 L25 9 L27 8 Z" fill="#E91E63"/>
      <rect x="54" y="48" width="2" height="3" rx="0.5" fill="#F06292" transform="rotate(-20 55 49.5)"/>
    </svg>
  );
}

export function PromoIcon({ className = "w-16 h-16" }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Megaphone */}
      <g transform="translate(8, 16)">
        {/* Megaphone cone */}
        <path d="M8 8 L32 2 L32 30 L8 24 Z" fill="#E91E63"/>
        <path d="M8 8 L32 2 L32 16 L8 16 Z" fill="#EC407A"/>
        
        {/* Megaphone rim */}
        <ellipse cx="32" cy="16" rx="4" ry="14" fill="#F06292"/>
        <ellipse cx="32" cy="16" rx="2" ry="12" fill="#F8BBD0"/>
        
        {/* Handle */}
        <rect x="12" y="20" width="8" height="3" rx="1.5" fill="#C2185B"/>
        <rect x="14" y="23" width="4" height="6" rx="2" fill="#C2185B"/>
        
        {/* Megaphone detail */}
        <ellipse cx="8" cy="16" rx="3" ry="8" fill="#EC407A"/>
      </g>
      
      {/* Sound waves/announcement lines */}
      <path d="M44 12 L50 8" stroke="#E91E63" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M46 18 L54 16" stroke="#E91E63" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M46 26 L54 28" stroke="#E91E63" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M44 32 L50 36" stroke="#E91E63" strokeWidth="2.5" strokeLinecap="round"/>
      
      {/* Additional sound waves */}
      <path d="M48 14 L54 12" stroke="#F06292" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>
      <path d="M48 22 L56 22" stroke="#F06292" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>
      <path d="M48 30 L54 32" stroke="#F06292" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>
      
      {/* Percentage symbol for promo */}
      <g transform="translate(14, 42)">
        <circle cx="4" cy="4" r="3" fill="#E91E63"/>
        <circle cx="20" cy="14" r="3" fill="#E91E63"/>
        <line x1="2" y1="16" x2="22" y2="2" stroke="#EC407A" strokeWidth="3" strokeLinecap="round"/>
        
        {/* Percent inner circles */}
        <circle cx="4" cy="4" r="1.5" fill="#FCE4EC"/>
        <circle cx="20" cy="14" r="1.5" fill="#FCE4EC"/>
      </g>
      
      {/* Stars/sparkles */}
      <path d="M54 44 L55 46 L57 47 L55 48 L54 50 L53 48 L51 47 L53 46 Z" fill="#E91E63"/>
      <circle cx="10" cy="52" r="1.5" fill="#E91E63" opacity="0.6"/>
      <circle cx="56" cy="10" r="1.5" fill="#E91E63" opacity="0.6"/>
    </svg>
  );
}