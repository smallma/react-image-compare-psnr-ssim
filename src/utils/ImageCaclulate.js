import { Image as IJSImage } from 'image-js';
import ssim from 'ssim.js';


export const ImageCaclulate = async (files) => {
  try {
    if (!files || files.length !== 2) {
      throw new Error('Not enough files provided');
    }

    const results = await Promise.all(
      files.map(async (file, index) => {
        const imgJsObj = await transferImageJsObj(file); // Await the image object

        const filePath = URL.createObjectURL(file);

        return {
          file,
          filePath,
          imgJsObj,
          fileName: file.name,
          size: file.size / 1024,
        };
      })
    );

    const psnr = calculateMethod1PSNR(results[0].imgJsObj, results[1].imgJsObj);
    console.log('ImageCaclulate PSNR:', psnr);

    return {
      img1: results[0].imgJsObj,
      img2: results[1].imgJsObj,
      fileName1: results[0].fileName,
      fileName2: results[1].fileName,
      filePath1: results[0].filePath,
      filePath2: results[1].filePath,
      size1: results[0].size,
      size2: results[1].size,
      psnr: calculateMethod1PSNR(results[0].imgJsObj, results[1].imgJsObj),
      ssim: calculateMethod1SSIM(results[0].imgJsObj, results[1].imgJsObj),
      ssim2: calculateMethod2SSIM(results[0].imgJsObj, results[1].imgJsObj),
    };
  } catch (error) {
    console.error('Error processing files:', error);
    throw error;
  }
};

const transferImageJsObj = async (file) => {
  const imgPath = URL.createObjectURL(file);
  try {
    const imgJsObj = await IJSImage.load(imgPath);
    return imgJsObj;
  } finally {
    URL.revokeObjectURL(imgPath); 
  }
};

const calculateMethod1PSNR = (img1, img2) => {
  if (img1.width !== img2.width || img1.height !== img2.height) {
    throw new Error('Images must have the same dimensions');
  }

  let mse = 0;
  const pixels = img1.width * img1.height;
  for (let i = 0; i < pixels; i++) {
    for (let c = 0; c < 3; c++) {
      const diff = img1.data[i * 4 + c] - img2.data[i * 4 + c];
      mse += diff * diff;
    }
  }

  console.log('[calculateMethod1PSNR] pixels:', pixels, 'width:', img1.width, 'height:', img1.height);

  mse /= (pixels * 3);
  if (mse === 0) return Infinity;
  return 20 * Math.log10(255 / Math.sqrt(mse));
};

const calculateMethod1SSIM = (img1, img2) => {
  const img1Grey = img1.grey();
  const img2Grey = img2.grey();
  let mean1 = 0, mean2 = 0, cov = 0, var1 = 0, var2 = 0;
  const pixels = img1Grey.width * img1Grey.height;
  for (let i = 0; i < pixels; i++) {
    const v1 = img1Grey.data[i] / 255;
    const v2 = img2Grey.data[i] / 255;
    mean1 += v1;
    mean2 += v2;
    var1 += v1 * v1;
    var2 += v2 * v2;
    cov += v1 * v2;
  }
  mean1 /= pixels;
  mean2 /= pixels;
  var1 = var1 / pixels - mean1 * mean1;
  var2 = var2 / pixels - mean2 * mean2;
  cov = cov / pixels - mean1 * mean2;
  const c1 = 0.01 ** 2, c2 = 0.03 ** 2;
  return ((2 * mean1 * mean2 + c1) * (2 * cov + c2)) / ((mean1 * mean1 + mean2 * mean2 + c1) * (var1 + var2 + c2));
};

const calculateMethod2SSIM = (img1, img2) => {
  const { mssim } = ssim(img1, img2);
  return mssim;
};
