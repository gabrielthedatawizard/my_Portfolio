import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';
import { useGallery } from '@/hooks/useData';
import { isSupabaseConfigured } from '@/lib/supabase';

interface PhotoItem {
  id: number;
  src: string;
  alt: string;
  span: string;
}

const samplePhotos: PhotoItem[] = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop',
    alt: 'Health Data Visualization',
    span: 'col-span-1 row-span-2',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop',
    alt: 'Analytics Dashboard',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop',
    alt: 'AI Neural Network',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&h=600&fit=crop',
    alt: 'Database Systems',
    span: 'col-span-1 row-span-2',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=400&fit=crop',
    alt: 'Digital Health',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop',
    alt: 'Data Analysis',
    span: 'col-span-1 row-span-1',
  },
];

const SplitPhotoItem: React.FC<{ photo: PhotoItem; index: number }> = ({ photo, index }) => {
  const { animationsEnabled, reducedMotion } = useTheme();
  const shouldAnimate = animationsEnabled && !reducedMotion;

  return (
    <motion.div
      className={`relative overflow-hidden rounded-2xl ${photo.span} group`}
      initial={shouldAnimate ? { opacity: 0, y: 30 } : false}
      whileInView={shouldAnimate ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, margin: '-50px' }}
      transition={shouldAnimate ? { duration: 0.6, delay: index * 0.1 } : undefined}
    >
      <div className="absolute inset-0">
        <img
          src={photo.src}
          alt={photo.alt}
          loading="lazy"
          decoding="async"
          className={`w-full h-full object-cover ${shouldAnimate ? 'transition-transform duration-700' : ''} group-hover:scale-110`}
        />
      </div>

      {/* Overlay */}
      <div className={`absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 ${shouldAnimate ? 'transition-opacity duration-500' : ''}`} />

      {/* Content */}
      <div className={`absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 ${shouldAnimate ? 'transition-transform duration-500' : ''}`}>
        <p className="text-white font-medium text-sm">{photo.alt}</p>
      </div>

      {/* Border glow on hover */}
      <div className={`absolute inset-0 rounded-2xl border-2 border-electric/0 group-hover:border-electric/50 ${shouldAnimate ? 'transition-colors duration-500' : ''} pointer-events-none`} />

      {/* Shine effect */}
      {shouldAnimate && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ x: '-100%' }}
          whileHover={{ x: '100%' }}
          transition={{ duration: 0.6 }}
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
          }}
        />
      )}
    </motion.div>
  );
};

const SplitPhotoGallery: React.FC = () => {
  const { data: galleryData, loading } = useGallery();
  const { animationsEnabled, reducedMotion } = useTheme();
  const shouldAnimate = animationsEnabled && !reducedMotion;

  const photos = useMemo<PhotoItem[]>(() => {
    if (!isSupabaseConfigured) return samplePhotos;
    if (galleryData.length === 0) return [];

    const spanPattern = ['col-span-1 row-span-2', 'col-span-1 row-span-1', 'col-span-1 row-span-1'];
    return galleryData.map((item, index) => ({
      id: index + 1,
      src: item.media_url,
      alt: item.caption || `Gallery image ${index + 1}`,
      span: spanPattern[index % spanPattern.length],
    }));
  }, [galleryData]);

  return (
    <section className="relative py-24 md:py-32 bg-charcoal overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-electric/5 via-transparent to-electric/5" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={shouldAnimate ? { opacity: 0, y: 30 } : false}
          whileInView={shouldAnimate ? { opacity: 1, y: 0 } : undefined}
          viewport={{ once: true }}
          transition={shouldAnimate ? { duration: 0.6 } : undefined}
        >
          <motion.span className="text-sm text-electric uppercase tracking-widest mb-4 block">
            Visual Journey
          </motion.span>
          <motion.h2 className="text-section font-bold text-white mb-6">
            Work in <span className="text-electric">Action</span>
          </motion.h2>
          <motion.p className="text-white/70 text-lg">
            A glimpse into the data-driven world of health innovation.
          </motion.p>
        </motion.div>

        {/* Bento Grid Gallery */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {photos.map((photo, index) => (
            <SplitPhotoItem key={photo.id} photo={photo} index={index} />
          ))}
        </div>

        {!loading && photos.length === 0 && (
          <p className="text-center text-white/40 mt-8">No gallery items published yet.</p>
        )}
      </div>
    </section>
  );
};

export default SplitPhotoGallery;
