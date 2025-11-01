import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Measurement() {
  const [planImage, setPlanImage] = useState(null);
  const [points, setPoints] = useState([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const canvasRef = useRef(null);
  const imgRef = useRef(null);
  const navigate = useNavigate();

  const color = "#a7958f";

  // Upload floor plan image
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setPlanImage(event.target.result);
        setPoints([]);
        setIsDrawing(false);
      };
      reader.readAsDataURL(file);
    }
  };

  // Image load status
  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  // Draw the image and lines
  const drawCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const img = imgRef.current;
    if (!canvas || !img) return;

    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.fillStyle = color;
    ctx.font = "24px Arial";

    for (let i = 0; i < points.length; i += 2) {
      if (points[i + 1]) {
        const p1 = points[i];
        const p2 = points[i + 1];

        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(p1.x, p1.y, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(p2.x, p2.y, 5, 0, Math.PI * 2);
        ctx.fill();

        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const text = `${(distance / 50).toFixed(1)}m`;

        const midX = (p1.x + p2.x) / 2;
        const midY = (p1.y + p2.y) / 2;

        ctx.fillStyle = "rgba(255,255,255,0.8)";
        ctx.fillRect(midX - 35, midY - 25, 70, 35);
        ctx.fillStyle = "black";
        ctx.textAlign = "center";
        ctx.fillText(text, midX, midY + 5);
      }
    }
  };

  // Canvas click to set points
  const handleCanvasClick = (e) => {
    if (!planImage || !imageLoaded) return;

    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newPoint = { x, y };

    if (!isDrawing) {
      setPoints([...points, newPoint]);
      setIsDrawing(true);
    } else {
      setPoints([...points, newPoint]);
      setIsDrawing(false);
    }
  };

  // Redraw when image or points change
  useEffect(() => {
    if (imageLoaded) drawCanvas();
  }, [points, imageLoaded]);

  const clearAll = () => {
    setPoints([]);
    setIsDrawing(false);
  };

  const undoLast = () => {
    if (points.length > 0) {
      if (isDrawing) {
        setPoints(points.slice(0, -1));
        setIsDrawing(false);
      } else {
        setPoints(points.slice(0, -2));
        setIsDrawing(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-[#f6f4f3] to-gray-100 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <h1 className="text-4xl font-extrabold text-gray-800">
            📐 Plan <span className="text-[#a7958f]">Measurement Tool</span>
          </h1>

          <button
            onClick={() => navigate("/")}
            className="px-3 sm:px-4 py-2 text-xs sm:text-sm md:text-base font-medium text-gray-700 border border-gray-300 rounded-full hover:bg-gray-100 transition-all duration-300 flex items-center justify-center w-full sm:w-auto"
          >
            ← Back to Home
          </button>
        </div>

        {/* Upload + Controls */}
        <div className="mb-6 flex flex-col md:flex-row md:justify-start space-y-4 md:space-y-0 md:space-x-4">
          <label className="block md:w-1/2">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="block w-full text-sm text-gray-500
                file:mr-4 file:py-2 file:px-4
                file:rounded-full file:border-0
                file:text-sm file:font-semibold
                file:bg-amber-50 file:text-[#a7958f]
                hover:file:bg-amber-100"
            />
          </label>

          <button
            onClick={undoLast}
            disabled={points.length === 0}
            className={`px-4 py-2 rounded-lg font-semibold text-sm transition duration-150 ${
              points.length === 0
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-gray-700 text-white hover:bg-gray-600"
            }`}
          >
            Undo Last Action
          </button>

          <button
            onClick={clearAll}
            disabled={points.length === 0}
            className={`px-4 py-2 rounded-lg font-semibold text-sm transition duration-150 ${
              points.length === 0
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-red-500 text-white hover:bg-red-600"
            }`}
          >
            Clear All
          </button>
        </div>

        {/* Image + Canvas */}
        <div className="relative border-4 border-dashed border-gray-300 rounded-lg overflow-hidden w-full mx-auto">
          {!planImage && (
            <div className="p-20 text-center text-gray-500">
              Please upload a floor plan image (JPEG, PNG) to begin measuring.
            </div>
          )}

          {planImage && (
            <div className="relative inline-block w-full h-auto">
              <img
                ref={imgRef}
                src={planImage}
                alt="Uploaded Plan"
                onLoad={handleImageLoad}
                className="opacity-0 absolute top-0 left-0 pointer-events-none"
              />

              <canvas
                ref={canvasRef}
                onClick={handleCanvasClick}
                className="w-full h-full cursor-crosshair block"
              />
            </div>
          )}
        </div>

        {/* Status */}
        {planImage && (
          <div className="mt-4 p-4 bg-gray-100 rounded-lg border border-gray-200">
            <p className="text-lg font-medium text-gray-800">
              Status:{" "}
              {isDrawing ? (
                <span className="text-red-600">
                  Click to set the end point of the line.
                </span>
              ) : (
                <span className="text-green-600">
                  Click to set the start point of a new measurement.
                </span>
              )}
            </p>
            <p className="text-sm text-gray-500 mt-2">
              *Note: The calculated measurement is just a visual mock-up, not an
              accurate scale.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Measurement;
  