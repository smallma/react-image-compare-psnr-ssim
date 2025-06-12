import ReactCompareImage from 'react-compare-image';


function ImageCompare( {sizeData} ) {
  console.log('[ImageCompare] sizeData: ', sizeData, sizeData[0].filePath, sizeData[1].filePath);

  return (
    <div className="conclusion-container">
      <ReactCompareImage leftImage={sizeData[0].filePath} rightImage={sizeData[1].filePath} />
    </div>
  );
}
export default ImageCompare;