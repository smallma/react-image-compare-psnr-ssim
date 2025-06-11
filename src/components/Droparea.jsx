import React, { useCallback } from 'react';
import {useDropzone} from 'react-dropzone'

function Droparea({ onFilesDrop }) {
  const onDrop = useCallback(acceptedFiles => {
    console.log('MyDropzone: ', acceptedFiles);
    onFilesDrop(acceptedFiles);
  }, [onFilesDrop]);
  const {getRootProps, getInputProps, isDragActive} = useDropzone({onDrop})

  return (
    <div {...getRootProps()} className="dropzone-container w-[calc(100vw-100px)] m-10 min-h-64 border-2 border-dashed border-gray-300 rounded-lg flex justify-center items-center m-4">
      <input {...getInputProps()} />
      {
        isDragActive ?
          <p className="p-10">Drop the files here ...</p> :
          <p className="p-10">Drag 'n' drop TWO images</p>
      }
    </div>
  )
}

export default Droparea;
