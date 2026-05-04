import Image from 'next/image';
import { Eye, MessageCircle } from 'lucide-react';

const Card = ({ article }) => {
  return (
<div className="relative min-w-65 h-120 rounded-2xl overflow-hidden group cursor-pointer shrink-0">
     
      <Image
        src={article.image}
        alt={article.title}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-110"
      />
      
      <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent" />


      <div className="absolute top-4 right-4 text-white/90 text-xs font-medium">
        {article.readTime}
      </div>

      <div className="absolute bottom-0 p-5 w-full flex flex-col gap-3">
        <div className="flex items-center gap-3 text-white/80 text-xs">
          <span className="flex items-center gap-1"><Eye size={14} /> {article.views}</span>
          <span className="flex items-center gap-1"><MessageCircle size={14} /> 10</span>
        </div>
        
        <h3 className="text-white font-bold text-sm leading-snug line-clamp-3">
          {article.title}
        </h3>
        
        <div>
          <span className="bg-blue-600 text-white text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-wider">
            {article.category}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Card;
