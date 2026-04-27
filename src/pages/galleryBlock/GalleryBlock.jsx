import coronaIcon from '../../images/Icon-Corona-virus.svg';
import marinaPalms1 from '../../images/marina-palms1.jpg';
import marinaPalms2 from '../../images/marina-palms2.jpg';
import editionResidens1 from '../../images/edition-residens1.jpg';
import editionResidens2 from '../../images/edition-residens2.jpg';
import faenaHouse1 from '../../images/faena-house1.jpg';
import faenaHouse2 from '../../images/faena-house2.jpg';

function GalleryBlock() {
  return (
    <div className="gallery-block" id="gallery">
      <div className="heading-icon">
        <h2 className="heading2">Gallery</h2>
        <img className="coronaIcon" src={coronaIcon} alt="coronaIcon" />
      </div>
      <div>
        <div className="photo-block">
          <img className="marinaPalms1" src={marinaPalms1} alt="Marina Palms" />
          <img className="marinaPalms2" src={marinaPalms2} alt="Marina Palms" />
        </div>
        <p className="places-names">
          <span style={{ color: '#0075FF', fontWeight: 'bold' }}>
            Marina Palms
          </span>
          / North Miami Beach, FL 33162
        </p>
      </div>
      <div>
        <div className="photo-block">
          <img
            className="editionResidens1"
            src={editionResidens1}
            alt="Edition Residens"
          />
          <img
            className="editionResidens2"
            src={editionResidens2}
            alt="Edition Residens"
          />
        </div>
        <p className="places-names">
          <span style={{ color: '#0075FF', fontWeight: 'bold' }}>
            Edition Residens
          </span>
          / Miami Beach, FL 33139
        </p>
      </div>
      <div>
        <div className="photo-block">
          <img className="faenaHouse1" src={faenaHouse1} alt="Faena House" />
          <img className="faenaHouse2" src={faenaHouse2} alt="Faena House" />
        </div>
        <p className="places-names">
          <span style={{ color: '#0075FF', fontWeight: 'bold' }}>
            Faena House
          </span>
          / Miami Beach, FL 33140
        </p>
      </div>

      <button className="button" type="button">
        View all
      </button>
    </div>
  );
}

export default GalleryBlock;
