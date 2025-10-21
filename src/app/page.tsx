"use client";

import { useState, useRef, useCallback } from "react";
import imageCompression from "browser-image-compression";

interface ProcessedImage {
  file: File;
  originalSize: number;
  compressedSize: number;
  compressionRatio: number;
  url: string;
}

export default function ImageCompressor() {
  const [originalImage, setOriginalImage] = useState<File | null>(null);
  const [processedImages, setProcessedImages] = useState<ProcessedImage[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [settings, setSettings] = useState({
    maxSizeMB: 1,
    maxWidthOrHeight: 1920,
    useWebWorker: true,
    quality: 0.8,
  });
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const originalImageRef = useRef<HTMLImageElement>(null);

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const handleFileSelect = useCallback((file: File) => {
    if (file && file.type.startsWith("image/")) {
      setOriginalImage(file);
      setProcessedImages([]);
      setProgress(0);
    } else {
      alert("Please select a valid image file.");
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  }, [handleFileSelect]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  const handleFileInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelect(files[0]);
    }
  }, [handleFileSelect]);

  const processImage = async () => {
    if (!originalImage) return;

    setIsProcessing(true);
    setProgress(0);
    setProcessedImages([]);

    try {
      const options = {
        maxSizeMB: settings.maxSizeMB,
        maxWidthOrHeight: settings.maxWidthOrHeight,
        useWebWorker: settings.useWebWorker,
        onProgress: (progress: number) => setProgress(progress),
      };

      const compressedFile = await imageCompression(originalImage, options);
      
      const processedImage: ProcessedImage = {
        file: compressedFile,
        originalSize: originalImage.size,
        compressedSize: compressedFile.size,
        compressionRatio: ((originalImage.size - compressedFile.size) / originalImage.size) * 100,
        url: URL.createObjectURL(compressedFile),
      };

      setProcessedImages([processedImage]);
    } catch (error) {
      console.error("Error compressing image:", error);
      alert("Error compressing image. Please try again.");
    } finally {
      setIsProcessing(false);
      setProgress(0);
    }
  };

  const downloadImage = (processedImage: ProcessedImage) => {
    const link = document.createElement("a");
    link.href = processedImage.url;
    link.download = `compressed_${originalImage?.name || "image"}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const resetAll = () => {
    setOriginalImage(null);
    setProcessedImages([]);
    setProgress(0);
    setIsProcessing(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Image Compressor & Resizer
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Compress and resize your images online for free. All processing happens in your browser - 
            your images never leave your device.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Upload Section */}
            <div className="space-y-6">
              {/* File Upload */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Upload Image
                </h2>
                
                <div
                  className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center hover:border-blue-500 dark:hover:border-blue-400 transition-colors cursor-pointer"
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileInputChange}
                    className="hidden"
                  />
                  
                  {originalImage ? (
                    <div className="space-y-4">
                      <img
                        ref={originalImageRef}
                        src={URL.createObjectURL(originalImage)}
                        alt="Original"
                        className="max-h-48 mx-auto rounded-lg shadow-md"
                      />
                      <div className="text-sm text-gray-600 dark:text-gray-300">
                        <p className="font-medium">{originalImage.name}</p>
                        <p>Size: {formatFileSize(originalImage.size)}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="text-6xl text-gray-400">📷</div>
                      <div>
                        <p className="text-lg font-medium text-gray-900 dark:text-white">
                          Drop your image here
                        </p>
                        <p className="text-gray-600 dark:text-gray-300">
                          or click to browse
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Settings */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Compression Settings
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Max File Size (MB)
                    </label>
                    <input
                      type="range"
                      min="0.1"
                      max="5"
                      step="0.1"
                      value={settings.maxSizeMB}
                      onChange={(e) => setSettings(prev => ({ ...prev, maxSizeMB: parseFloat(e.target.value) }))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>0.1 MB</span>
                      <span className="font-medium">{settings.maxSizeMB} MB</span>
                      <span>5 MB</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Max Width/Height (px)
                    </label>
                    <input
                      type="range"
                      min="100"
                      max="4000"
                      step="100"
                      value={settings.maxWidthOrHeight}
                      onChange={(e) => setSettings(prev => ({ ...prev, maxWidthOrHeight: parseInt(e.target.value) }))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>100px</span>
                      <span className="font-medium">{settings.maxWidthOrHeight}px</span>
                      <span>4000px</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Quality
                    </label>
                    <input
                      type="range"
                      min="0.1"
                      max="1"
                      step="0.1"
                      value={settings.quality}
                      onChange={(e) => setSettings(prev => ({ ...prev, quality: parseFloat(e.target.value) }))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>10%</span>
                      <span className="font-medium">{Math.round(settings.quality * 100)}%</span>
                      <span>100%</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button
                    onClick={processImage}
                    disabled={!originalImage || isProcessing}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium py-3 px-4 rounded-lg transition-colors"
                  >
                    {isProcessing ? "Processing..." : "Compress Image"}
                  </button>
                  
                  <button
                    onClick={resetAll}
                    className="px-4 py-3 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-medium rounded-lg transition-colors"
                  >
                    Reset
                  </button>
                </div>

                {isProcessing && (
                  <div className="mt-4">
                    <div className="flex justify-between text-sm text-gray-600 dark:text-gray-300 mb-2">
                      <span>Processing...</span>
                      <span>{Math.round(progress)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Results Section */}
            <div className="space-y-6">
              {processedImages.length > 0 && (
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    Compressed Image
                  </h2>
                  
                  {processedImages.map((processedImage, index) => (
                    <div key={index} className="space-y-4">
                      <img
                        src={processedImage.url}
                        alt="Compressed"
                        className="w-full max-h-64 object-contain rounded-lg shadow-md"
                      />
                      
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                          <p className="text-gray-600 dark:text-gray-300">Original Size</p>
                          <p className="font-semibold text-gray-900 dark:text-white">
                            {formatFileSize(processedImage.originalSize)}
                          </p>
                        </div>
                        <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                          <p className="text-gray-600 dark:text-gray-300">Compressed Size</p>
                          <p className="font-semibold text-gray-900 dark:text-white">
                            {formatFileSize(processedImage.compressedSize)}
                          </p>
                        </div>
                      </div>
                      
                      <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-green-800 dark:text-green-200 font-medium">
                              Space Saved
                            </p>
                            <p className="text-green-600 dark:text-green-300 text-sm">
                              {formatFileSize(processedImage.originalSize - processedImage.compressedSize)} 
                              ({processedImage.compressionRatio.toFixed(1)}% reduction)
                            </p>
                          </div>
                          <button
                            onClick={() => downloadImage(processedImage)}
                            className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                          >
                            Download
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Features */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Features
                </h2>
                <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>100% client-side processing - your images never leave your device</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>Supports JPEG, PNG, WebP, and other image formats</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>Adjustable compression settings</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>Drag and drop or click to upload</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>Before/after comparison</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>Free to use, no registration required</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}