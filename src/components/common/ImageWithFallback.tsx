import React, { useState } from 'react';
import { Shirt, ImageOff, Sparkles } from 'lucide-react';

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackCategory?: string;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  className,
  fallbackCategory = 'Fashion',
  ...props
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // High-res royalty-free editorial fallback pool by category
  const categoryFallbacks: Record<string, string> = {
    ethnic: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
    women: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80',
    men: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80',
    footwear: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80',
    accessories: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
    default: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80'
  };

  const getFallbackUrl = () => {
    const key = fallbackCategory.toLowerCase();
    return categoryFallbacks[key] || categoryFallbacks.default;
  };

  if (hasError) {
    return (
      <div className={`relative flex flex-col items-center justify-center bg-zinc-100 dark:bg-zinc-800 text-zinc-400 dark:text-zinc-500 overflow-hidden ${className}`}>
        <img
          src={getFallbackUrl()}
          alt={alt || 'Fashion piece placeholder'}
          className="w-full h-full object-cover opacity-80 filter brightness-95"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent flex items-end p-2.5">
          <span className="text-[10px] font-bold text-white bg-zinc-900/80 backdrop-blur-xs px-2 py-0.5 rounded flex items-center gap-1">
            <Sparkles className="w-2.5 h-2.5 text-emerald-400" />
            Curated Sample
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {!isLoaded && (
        <div className="absolute inset-0 bg-zinc-200 dark:bg-zinc-800 animate-pulse" />
      )}
      <img
        src={src}
        alt={alt}
        className={`w-full h-full object-cover transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        {...props}
      />
    </div>
  );
};
