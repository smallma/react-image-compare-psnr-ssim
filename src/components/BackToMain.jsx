import React from 'react';
import { NavLink } from 'react-router';


function BackToMain() {
  // const navigate = useNavigate();

  return (
    <NavLink
        to="/tools/image-compare-psnr-ssim/" end
        className="relative inline-block mt-10 p-4 text-white bg-blue-500 hover:bg-blue-700 rounded"
        
      >
        Back to Upload
    </NavLink>
  );
}

export default BackToMain;