import React from "react";

const DataAnnotation = () => {
  return (
    <section className="py-20 bg-linear-to-r from-green-50 to-blue-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Data Annotation Services
        </h2>
        <p className="text-lg text-center mb-12 max-w-3xl mx-auto">
          Our data annotation outsourcing services provide accurate labeling and
          categorization of data for machine learning models, ensuring
          high-quality training datasets for AI and analytics applications.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-4">Image Annotation</h3>
            <p className="text-gray-600">
              Precise labeling of images for computer vision tasks, including
              bounding boxes, segmentation, and keypoint detection.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-4">Text Annotation</h3>
            <p className="text-gray-600">
              Annotate text data for NLP models with entity recognition,
              sentiment analysis, and categorization.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-4">Video Annotation</h3>
            <p className="text-gray-600">
              Frame-by-frame video labeling for object tracking, action
              recognition, and scene understanding.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DataAnnotation;
