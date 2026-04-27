import coronaIcon from '../../images/Icon-Corona-virus.svg';
import marinaPalms1 from '../../images/marina-palms1.jpg';
import marinaPalms2 from '../../images/marina-palms2.jpg';
import editionResidens1 from '../../images/edition-residens1.jpg';
import editionResidens2 from '../../images/edition-residens2.jpg';
import faenaHouse1 from '../../images/faena-house1.jpg';
import faenaHouse2 from '../../images/faena-house2.jpg';
import { useState } from 'react';

const galleryItems = [
  {
    id: 1,
    title: 'Marina Palms',
    address: 'North Miami Beach, FL 33162',
    photos: [
      { src: marinaPalms1, alt: 'Marina Palms', className: 'marinaPalms1' },
      { src: marinaPalms2, alt: 'Marina Palms', className: 'marinaPalms2' },
    ],
  },
  {
    id: 2,
    title: 'Edition Residens',
    address: 'Miami Beach, FL 33139',
    photos: [
      {
        src: editionResidens1,
        alt: 'Edition Residens',
        className: 'editionResidens1',
      },
      {
        src: editionResidens2,
        alt: 'Edition Residens',
        className: 'editionResidens2',
      },
    ],
  },
  {
    id: 3,
    title: 'Faena House',
    address: 'Miami Beach, FL 33140',
    photos: [
      { src: faenaHouse1, alt: 'Faena House', className: 'faenaHouse1' },
      { src: faenaHouse2, alt: 'Faena House', className: 'faenaHouse2' },
    ],
  },
  {
    id: 4,
    title: 'Marina Palms',
    address: 'North Miami Beach, FL 33162',
    photos: [
      { src: marinaPalms1, alt: 'Marina Palms', className: 'marinaPalms1' },
      { src: marinaPalms2, alt: 'Marina Palms', className: 'marinaPalms2' },
    ],
  },
  {
    id: 5,
    title: 'Edition Residens',
    address: 'Miami Beach, FL 33139',
    photos: [
      {
        src: editionResidens1,
        alt: 'Edition Residens',
        className: 'editionResidens1',
      },
      {
        src: editionResidens2,
        alt: 'Edition Residens',
        className: 'editionResidens2',
      },
    ],
  },
];

function GalleryBlock() {
  const initialCount = 3;
  const [visibleCount, setVisibleCount] = useState(initialCount);
  const isAllVisible = visibleCount >= galleryItems.length;

  const handleGalleryButtonClick = () => {
    if (isAllVisible) {
      setVisibleCount(initialCount);
    } else {
      setVisibleCount((prev) => prev + 2);
    }
  };

  return (
    <div className="gallery-block" id="gallery">
      <div className="heading-icon">
        <h2 className="heading2">Gallery</h2>
        <img className="coronaIcon" src={coronaIcon} alt="coronaIcon" />
      </div>

      {galleryItems.slice(0, visibleCount).map((item) => (
        <div key={item.id}>
          <div className="photo-block">
            {item.photos.map((photo) => (
              <img
                key={photo.className}
                className={photo.className}
                src={photo.src}
                alt={photo.alt}
              />
            ))}
          </div>
          <p className="places-names">
            <span style={{ color: '#0075FF', fontWeight: 'bold' }}>
              {item.title}
            </span>
            / {item.address}
          </p>
        </div>
      ))}

      <button
        className="button"
        type="button"
        onClick={handleGalleryButtonClick}
      >
        {isAllVisible ? 'View less' : 'View all'}
      </button>
    </div>
  );
}

export default GalleryBlock;
