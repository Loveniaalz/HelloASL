'use client'
import { useEffect, useRef, useState } from 'react';
import * as tf from '@tensorflow/tfjs';

export default function CameraDetection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [prediction, setPrediction] = useState<string>('N/A');  // Initially show "N/A"
  const [loading, setLoading] = useState(true);
  const [model, setModel] = useState<tf.LayersModel | null>(null);
  const [lastPredicted, setLastPredicted] = useState(Date.now());

  // ASL letter mapping (0 => A, 1 => B, ..., 25 => Z)
  const aslLetters = [
    'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O',
    'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'
  ];

  // Load the model once when the component mounts
  useEffect(() => {
    const loadModel = async () => {
      try {
        const model = await tf.loadLayersModel('/model/model.json');
        setModel(model);
        setLoading(false);
      } catch (error) {
        console.error('Error loading model', error);
      }
    };

    loadModel();
  }, []);

  useEffect(() => {
    const startCamera = async () => {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    };

    startCamera();
  }, []);

  const resizeCanvas = (canvas: HTMLCanvasElement, width: number, height: number) => {
    const context = canvas.getContext('2d');
    if (context) {
      context.drawImage(videoRef.current as HTMLVideoElement, 0, 0, width, height);
    }
  };

  const makePrediction = async () => {
    if (!model || !canvasRef.current) return;

    // Resize the video frame to 224x224 for the model input
    const canvas = canvasRef.current;
    resizeCanvas(canvas, 224, 224);

    // Convert the canvas image to a tensor and normalize
    const imgTensor = tf.browser.fromPixels(canvas);
    const normalizedImg = imgTensor.div(255.0).expandDims(0); // Normalize and add batch dimension

    // Make a prediction
    const prediction = await model.predict(normalizedImg) as tf.Tensor;
    const predictedClass = prediction.argMax(-1).dataSync()[0];

    // Map prediction (0-25) to corresponding letter
    setPrediction(aslLetters[predictedClass]);
    setLastPredicted(Date.now());
  };

  useEffect(() => {
    // Set up an interval to predict every 5 seconds
    const interval = setInterval(() => {
      if (model && Date.now() - lastPredicted >= 5000) {
        makePrediction();
      }
    }, 100); // Check every 100ms for the 5-second condition

    return () => clearInterval(interval);
  }, [model, lastPredicted]);

  return (
    <div>
      {loading ? (
        <p>Loading model...</p>
      ) : (
        <div className="min-h-screen flex flex-col items-center justify-start bg-gray-100 p-4 pt-8">
      <h1 className="text-4xl font-bold text-center mb-6 text-gray-800">HelloASL Detection</h1>
      <div className="flex flex-col lg:flex-row gap-6 items-center justify-center w-full max-w-7xl">
        <div className="w-full lg:w-2/3">
          <div className="relative bg-gray-800 rounded-lg overflow-hidden aspect-video shadow-lg">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover"
            />
           <canvas ref={canvasRef} width="224" height="224" className="hidden" />
            {!videoRef.current?.srcObject && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-xl text-center">
                <p>Show your hand sign to camera! &gt;_&lt;</p>
                <p className="mt-2">(Tips: have a simple and clear background for more accurate result)</p>
              </div>
            )}

          </div>
        </div>
        <div className="w-full lg:w-1/3 flex flex-col items-center">
          <h2 className="text-2xl font-semibold mb-2 text-gray-700">Predicted Letter</h2>
          <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl p-8 flex items-center justify-center w-full h-48 shadow-lg">
            <span className="text-7xl font-bold text-gray-800 transition-all duration-300 ease-in-out transform hover:scale-110">
              {prediction || 'N/A'}
            </span>
          </div>
        </div>
      </div>
    </div>
      )}
    </div>
    
  )
}

