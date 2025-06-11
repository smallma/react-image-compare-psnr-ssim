import React, { useState, useEffect } from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';

import { formatUnit } from '../utils/Tools';
import Conclusion from './Conclusion';
import DomainRadarChart from './DomainRadarChart';
import ImageSizeBarChart from './ImageSizeBarChart';
import BackToMain from './BackToMain';


function Results({ results }) {
  // const navigate = useNavigate();

  const [dataResults, setDataResults] = useState([
    {
      subject: 'PSNR',
      A: 0,
      fullMark: 1,
    },
    {
      subject: 'SSIM 1',
      A: 0,
      fullMark: 1,
    },
    {
      subject: 'SSIM 2',
      A: 0,
      fullMark: 1,
    }
  ]);

  const [sizeData, setSizeData] = useState([
    {
      name: 'img1',
      img: 0,
      amt: 1024,
    },
    {
      name: 'img2',
      img: 0,
      amt: 1024,
    },
  ]);

  useEffect(() => {
    if (results && results.psnr && results.ssim && results.ssim2) {
      const resultsData = [
        {
          subject: 'PSNR',
          A: results.psnr / 50,
          fullMark: 1,
        },
        {
          subject: 'SSIM 1',
          A: results.ssim < 0 ? 0 : results.ssim,
          fullMark: 1,
        },
        {
          subject: 'SSIM 2',
          A: results.ssim2 < 0 ? 0 : results.ssim2,
          fullMark: 1,
        },
      ];

      console.log('Results Data:', resultsData);
      setDataResults(resultsData);
    }

    if (results && results.size1 && results.size2) {
      const maxSize = Math.max(results.size1, results.size2);
      const adjustMaxSize = Math.ceil(maxSize / 1024) * 1024;
      
      const dataSize = [
        {
          name: results.fileName1,
          img: results.size1,
          amt: adjustMaxSize,
        },
        {
          name: results.fileName2,
          img: results.size2,
          amt: adjustMaxSize,
        }
      ];

      console.log('Size Data:', dataSize);
      setSizeData(dataSize);
    }
  }, [results]);

  return (
    results && results.img1 && results.img2 ? (
      <div className="results">
        <h2 className="text-2xl font-bold mb-4">Results</h2>

        <div>
          <Conclusion dataResults={dataResults} sizeData={sizeData} />
        </div>

        <div className="mt-8 w-full flex flex-row gap-4"> 
          <div className="w-1/2">
            <h3 className="text-xl font-semibold mb-4 text-gray-300">Image Size Comparison</h3>
            <ImageSizeBarChart sizeData={sizeData} />
          </div>

          <div className="w-1/2">
            <h3 className="text-xl font-semibold mb-4 text-gray-300">Quality Comparison</h3>
            <DomainRadarChart dataResults={dataResults}/>
          </div>  
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="result-item flex no-wrap gap-4 p-4 border border-gray-900 rounded-lg shadow-sm bg-gray-900 text-white">
            <div className="w-1/2 flex justify-center item-center flex-col">
              <h3 className="text-sm font-semibold overflow-hidden whitespace-nowrap text-ellipsis text-gray-500">{results.fileName1}</h3>
              <p className="text-2xl mt-1">Size: {formatUnit(results.size1)}</p>
            </div>

            <div className="w-1/2 flex justify-center item-center flex-col">
              <h3 className="text-sm font-semibold overflow-hidden whitespace-nowrap text-ellipsis text-gray-500">{results.fileName2}</h3>
              <p className="text-2xl mt-1">Size: {formatUnit(results.size2)}</p>
            </div>
          </div>

          <div className="result-item p-4 border border-gray-900 rounded-lg shadow-sm bg-gray-900 text-white">
            <span className="block text-gray-400 m-2 text-sm">PSNR: <p className="inline text-2xl text-gray-200 pl-2">{results.psnr.toFixed(2)}</p></span>
            <span className="block text-gray-400 m-2 text-sm">SSIM (Method 1): <p className="inline text-2xl text-gray-200 pl-2">{results.ssim.toFixed(4)}</p></span>
            <span className="block text-gray-400 m-2 text-sm">SSIM (Method 2): <p className="inline text-2xl text-gray-200 pl-2">{results.ssim2.toFixed(4)}</p></span>
          </div>
        </div>
        <BackToMain />
      </div>
    ) : (
      <div>
        <BackToMain />
      </div>
    )
  );
}


export default Results;