import { Star, Quote, Play } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TestimonialCard({
  name,
  role,
  text,
  stars = 5,
  image,
  videoPlaceholder = false,
  onPlayClick
}) {
  return (
    <div className="bg-bg-ivory border border-secondary/15 p-6 md:p-8 flex flex-col justify-between h-full relative overflow-hidden group shadow-sm">
      {/* Decorative quotes background */}
      <Quote className="absolute right-6 top-6 w-16 h-16 text-secondary/5 -z-0 pointer-events-none" />

      <div className="relative z-10">
        {/* Star Rating */}
        <div className="flex items-center gap-1 mb-4">
          {[...Array(stars)].map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
          ))}
        </div>

        {/* Text */}
        <p className="font-serif italic text-dark-text/80 text-base md:text-lg leading-relaxed mb-6">
          "{text}"
        </p>
      </div>

      {/* Bride Details */}
      <div className="flex items-center gap-4 relative z-10 pt-4 border-t border-secondary/10">
        {videoPlaceholder ? (
          <div 
            onClick={onPlayClick}
            className="w-12 h-12 bg-primary/10 border border-secondary/30 rounded-full flex items-center justify-center cursor-pointer hover:bg-primary/20 transition-all duration-300 relative group/play"
          >
            {image ? (
              <img src={image} alt={name} className="w-full h-full object-cover rounded-full opacity-60" />
            ) : (
              <div className="w-full h-full bg-secondary/10 rounded-full" />
            )}
            <Play className="w-3.5 h-3.5 text-primary fill-primary absolute group-hover/play:scale-110 transition-transform duration-300" />
          </div>
        ) : (
          image && (
            <img 
              src={image} 
              alt={name} 
              className="w-12 h-12 rounded-full object-cover object-top border border-secondary/20" 
            />
          )
        )}
        
        <div>
          <h4 className="font-sans text-sm font-semibold text-primary tracking-wide uppercase">
            {name}
          </h4>
          <span className="font-sans text-xs text-secondary tracking-widest uppercase">
            {role}
          </span>
        </div>
      </div>
    </div>
  );
}
