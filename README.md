# React Image Compare Tool

This project is a React-based tool for comparing images using metrics like PSNR (Peak Signal-to-Noise Ratio) and SSIM (Structural Similarity Index). It provides a user-friendly interface to upload images, analyze their quality, and visualize the results using charts.

## Features

- **Drag-and-Drop Upload**: Easily upload two images for comparison.
- **PSNR and SSIM Calculation**: Analyze the quality of images using PSNR and SSIM metrics.
- **Interactive Charts**:
  - Radar chart for quality comparison.
  - Bar chart for image size comparison.
- **Responsive Design**: Works seamlessly on different screen sizes.

## Installation

1. Clone the repository:
   ```bash
   git clone git@github.com:smallma/react-image-compare-psnr-ssim.git
   cd react-image-compare-psnr-ssim
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open the app in your browser at [http://localhost:3000](http://localhost:3000/tools/image-compare-psnr-ssim/).

## Usage

1. Drag and drop two images into the upload area.
2. Wait for the processing to complete.
3. View the results, including:
   - PSNR and SSIM metrics.
   - Quality comparison in a radar chart.
   - Image size comparison in a bar chart.
   - Summary of results with a conclusion based on the metrics.
   - Image comparison using a slider to view differences.

## Project Structure

```
src/
├── App.js                # Main application component
├── components/           # Reusable React components
│   ├── BackToMain.jsx    # Button to navigate back to the main page
│   ├── Conclusion.jsx    # Summary of results
│   ├── DomainRadarChart.jsx # Radar chart for quality comparison
│   ├── Droparea.jsx      # Drag-and-drop upload area
│   ├── ImageCompare.jsx  # Image comparison component
│   ├── ImageSizeBarChart.jsx # Bar chart for size comparison
│   ├── Loading.jsx       # Loading spinner
│   ├── Results.jsx       # Results display page
├── utils/                # Utility functions
│   ├── ImageCaclulate.js # Image processing and metric calculation
│   ├── tools.js          # Helper functions
├── styles/               # Custom styles
├── App.css               # Global styles
```

## Dependencies

- **React**: Frontend framework.
- **Recharts**: For rendering interactive charts.
- **Tailwind CSS**: For styling.
- **image-js**: For image processing.

## Scripts

- `npm start`: Start the development server.
- `npm run build`: Build the app for production.
- `npm test`: Run tests.

## Algorithms
- **Peak Signal-to-Noise Ratio, PSNR**
When the PSNR is between 30–50 dB, differences between images become difficult to discern. Below 30 dB, differences are easily noticeable to the naked eye.
  PSNR Evaluation:
  If PSNR ≥ 50 dB, images are nearly identical.
  If 30 ≤ PSNR < 50 dB, differences are hard to discern.
  If PSNR < 30 dB, differences are noticeable.

- **Structural Similarity Index, SSIM**
If two images are identical, SSIM(x, x) = 1. The closer the SSIM value is to 1, the more similar the image is to the original.
  SSIM Evaluation:
  SSIM = 1 means identical images.
  SSIM ≥ 0.9 indicates high similarity.
  SSIM between 0.7 and 0.9 suggests moderate similarity.
  SSIM < 0.7 indicates noticeable differences.

## License

This project is licensed under the MIT License. See the LICENSE file for details.

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## Acknowledgments

- **Recharts** for the charting library.
- **image-js** for image processing utilities.
- **React Transition Group** for page transition animations.

## What's next
UI: https://ui.shadcn.com/
