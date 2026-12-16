"use client";
import React from "react";

export const AnnouncementBar: React.FC = () => {
  return (
    <div
      data-announcement-bar
      className="bg-[#1F3A2E] text-[#F7F5EE] text-xs py-2.5 px-4 text-center tracking-wide font-medium border-b border-[#162B22]"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-center">
        <span>
          Complimentary delivery on orders above ₹499 &nbsp;•&nbsp; 100%
          Plant-Based &amp; Lab-Tested Daily Nutrition
        </span>
      </div>
    </div>
  );
};
