import React, { useState } from 'react';
import './MyWork.css';
import mywork_data from '../../assets/mywork_data';
import menu_close from '../../assets/menu_close.png';

const MyWork = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const handleImageClick = (image) => {
    setSelectedImage(image);
  };

  const handleClose = () => {
    setSelectedImage(null);
  };

  return (
    <div id="work" className="mywok">
      <div className="mywork-title">
        <h1>My Latest Work</h1>
      </div>

      {selectedImage ? (
        <div className="zoomed-container">
          <div className="zoomed-content">
            <img className="zoomed-image" src={selectedImage} alt="Zoomed Work" />
            <img className="menuclose" src={menu_close} alt="Close" onClick={handleClose} />
          </div>
        </div>
      ) : (
        <div className="mywork-container">
          {mywork_data.map((work, index) => (
            <div key={index} className="work-item" onClick={() => handleImageClick(work.w_img)}>
              <img
                className="work-image"
                src={work.w_img}
                alt={`work-${index}`}
              />
              <div className="work-overlay">
                <h3>Project {index + 1}</h3>
                <p>Click to Explore</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyWork;
