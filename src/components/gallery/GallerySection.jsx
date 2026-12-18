import { useState } from 'react';
import { GALLERY_ITEMS } from '../../data/galleryItems';
import { GalleryHeader } from './GalleryHeader';
import { GalleryCategoryFilter } from './GalleryCategoryFilter';
import { GalleryGrid } from './GalleryGrid';
import { LightboxModal } from './LightboxModal';

export const GallerySection = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems =
    selectedCategory === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section id="gallery" className="py-24 bg-[#0A0A0A] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <GalleryHeader />

        <GalleryCategoryFilter
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <GalleryGrid items={filteredItems} onSelectItem={setLightboxIndex} />
      </div>

      <LightboxModal
        items={filteredItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(newIndex) => setLightboxIndex(newIndex)}
      />
    </section>
  );
};
