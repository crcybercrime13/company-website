import React from 'react';
import Card from '../../components/Card';

const Gallery = () => {
  const items = [1, 2, 3, 4, 5, 6];
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-4">
        <h1 className="text-5xl font-extrabold text-primary mb-12">Gallery</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map(i => (
            <Card key={i} className="h-64 bg-gray-100 flex items-center justify-center">
              <span className="text-gray-400 font-bold">Media / Event Image {i}</span>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
