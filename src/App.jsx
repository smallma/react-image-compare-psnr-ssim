import React, { useState, useRef } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from "react-router";

// import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
// import { CSSTransition, TransitionGroup, SwitchTransition } from 'react-transition-group';
import { CSSTransition, SwitchTransition } from 'react-transition-group'


import Loading from './components/Loading';
import Droparea from './components/Droparea';
import Results from './components/Results';
import { ImageCaclulate } from './utils/ImageCaclulate';
import './styles/App.css';


function MainApp() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);
  const [results, setResults] = useState({});
  const navigate = useNavigate();
  const location = useLocation();
  const nodeRef = useRef(null);

  const handleFilesDrop = async (acceptedFiles) => {
    setIsProcessing(true);
    setError(null);

    try {
      const processedData = await ImageCaclulate(acceptedFiles);
      setResults(processedData);
      console.log('Processed Data:', processedData);

      navigate('/tools/image-compare-psnr-ssim/results', { state: { results: processedData, error: null } });
    } catch (err) {
      setError(err.message);
      navigate('/tools/image-compare-psnr-ssim/results', { state: { results: {}, error: err.message } });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="App h-screen w-screen flex flex-col items-center justify-center bg-black text-white">
      <SwitchTransition>
        <CSSTransition
          key={location.pathname}
          nodeRef={nodeRef}
          timeout={300}
          classNames="page"
          unmountOnExit
          appear
        >
          <div ref={nodeRef} className="page-container overflow-scroll w-full h-full">
            <Routes>
              <Route
                path="/tools/image-compare-psnr-ssim/"
                element={
                  <div className="flex flex-col items-center justify-center h-full max-w-[1024px] m-auto">
                    <Droparea onFilesDrop={handleFilesDrop} />
                    <Loading isProcessing={isProcessing} />
                  </div>
                }
              />
              <Route
                path="/tools/image-compare-psnr-ssim/results"
                element={<Results results={results} error={error} />}
              />
            </Routes>
          </div>
        </CSSTransition>
      </SwitchTransition>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <MainApp />
    </BrowserRouter>
  );
}

export default App;
