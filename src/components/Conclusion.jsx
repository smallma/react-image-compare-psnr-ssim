import React from 'react';

function Conclusion({ results }) {
  // Extract PSNR and SSIM values from results
  const { psnr, ssim, ssim2 } = results;

  // Function to determine similarity based on PSNR
  const getPsnrScore = (psnrValue) => {
    if (psnrValue >= 50) return 3; // Very similar
    if (psnrValue >= 30) return 2; // Similar
    if (psnrValue >= 20) return 1; // Somewhat dissimilar
    return 0; // Very dissimilar
  };

  // Function to determine similarity based on SSIM
  const getSsimScore = (ssimValue) => {
    if (ssimValue >= 0.95) return 3; // Very similar
    if (ssimValue >= 0.8) return 2; // Similar
    if (ssimValue >= 0.6) return 1; // Somewhat dissimilar
    return 0; // Very dissimilar
  };

  // Function to determine overall similarity
  const getOverallConclusion = () => {
    const scores = [];
    if (psnr !== undefined) scores.push(getPsnrScore(psnr));
    if (ssim !== undefined) scores.push(getSsimScore(ssim));
    if (ssim2 !== undefined) scores.push(getSsimScore(ssim2));

    if (scores.length === 0) return { text: 'Insufficient data to determine', color: '#808080' }; // Gray for insufficient data

    const avgScore = scores.reduce((sum, score) => sum + score, 0) / scores.length;

    if (avgScore >= 2.5) {
      return { text: 'Very similar', color: '#28a745' }; // Green
    } else if (avgScore >= 1.5) {
      return { text: 'Similar', color: '#007bff' }; // Blue
    } else if (avgScore >= 0.5) {
      return { text: 'Somewhat dissimilar', color: '#ffc107' }; // Yellow
    } else {
      return { text: 'Very dissimilar', color: '#dc3545' }; // Red
    }
  };

  // Detailed conclusions for each metric
  const getPsnrConclusion = (psnrValue) => {
    if (psnrValue >= 45) return 'Images are nearly identical';
    if (psnrValue >= 30) return 'Images are very similar, differences are hard to discern';
    if (psnrValue >= 20) return 'Images have some differences';
    return 'Images have significant differences';
  };

  const getSsimConclusion = (ssimValue, metricName = 'SSIM') => {
    if (ssimValue >= 0.95) return `${metricName}: Images are nearly identical`;
    if (ssimValue >= 0.8) return `${metricName}: Images are very similar`;
    if (ssimValue >= 0.6) return `${metricName}: Images have some differences`;
    return `${metricName}: Images have significant differences`;
  };

  // Get conclusions and overall summary
  const psnrConclusion = psnr !== undefined ? getPsnrConclusion(psnr) : 'PSNR data not available';
  const ssimConclusion = ssim !== undefined ? getSsimConclusion(ssim, 'SSIM') : 'SSIM data not available';
  const ssim2Conclusion = ssim2 !== undefined ? getSsimConclusion(ssim2, 'SSIM2') : 'SSIM2 data not available';
  const { text: overallText, color: overallColor } = getOverallConclusion();

  return (
    <div className="conclusion-container">
      <span className="text-xl inline-block mb-4">
        Overall Similarity: <p className="inline-block text-3xl font-bold" style={{ color: overallColor, fontWeight: 'bold' }}>{overallText}</p>
      </span>

      <div className="flex flex-row gap-8 justify-center">
        <p className="text-gray-400">
          <strong>PSNR:</strong> {psnr !== undefined ? `${psnr.toFixed(2)} dB` : 'N/A'} - {psnrConclusion}
        </p>
        <p className="text-gray-400">
          <strong>SSIM:</strong> {ssim !== undefined ? ssim.toFixed(4) : 'N/A'} - {ssimConclusion}
        </p>
        <p className="text-gray-400">
          <strong>SSIM2:</strong> {ssim2 !== undefined ? ssim2.toFixed(4) : 'N/A'} - {ssim2Conclusion}
        </p>
      </div>
    </div>
  );
}

export default Conclusion;