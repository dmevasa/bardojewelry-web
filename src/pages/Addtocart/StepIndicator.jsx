import React from 'react';

const StepIndicator = ({ steps, currentStep }) => (
  <div className="p-8 bg-white">
    <div className="relative flex justify-between items-start max-w-4xl mx-auto">
      <div
        className="absolute top-6 h-[2px] bg-gray-200"
        style={{ left: '24px', right: '24px' }}
      />
      <div
        className="absolute top-6 h-[2px] bg-[#b4853e] transition-all duration-300"
        style={{
          left: '30px',
          width: currentStep > 1 ? `calc(${((currentStep - 1) / (steps.length - 1)) * 100}% - 50px)` : '0%',
        }}
      />
      {steps.map((step) => (
        <div key={step.id} className="flex flex-col items-center relative z-10 text-center">
          <div
            className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 text-sm font-medium ${
              currentStep >= step.id ? 'bg-[#b4853e] text-white' : 'bg-gray-200 text-gray-600'
            }`}
          >
            {step.id}
          </div>
          <span
            className={`text-sm font-medium whitespace-nowrap ${
              currentStep >= step.id ? 'text-black' : 'text-gray-500'
            }`}
          >
            {step.title}
          </span>
        </div>
      ))}
    </div>
  </div>
);

export default StepIndicator;