import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MapPin } from "lucide-react";

export default function BusinessCard() {
  return (
    <Card
      className="w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl bg-white shadow-xl border-0"
      style={{ aspectRatio: "3.5/2" }}
    >
      <CardContent className="p-0 relative overflow-hidden h-full">
        {/* 3D Cube design - proper isometric cube, scaled to span corners */}
        <div className="absolute left-0 top-0 w-full h-full overflow-hidden">
          <svg viewBox="0 0 120 100" className="w-full h-full">
            {/* 3D Cube with proper isometric perspective - moved even more left */}

            {/* Top face (yellow/gold) - proper diamond shape */}
            <polygon points="-47,12 -4,0 39,12 -4,24" fill="url(#topFace)" />

            {/* Left face (purple to blue gradient) - even more cut off by left edge */}
            <polygon points="-47,12 -4,24 -4,88 -47,76" fill="url(#leftFace)" />

            {/* Right face (orange to red gradient) - proper parallelogram */}
            <polygon points="-4,24 39,12 39,76 -4,88" fill="url(#rightFace)" />

            {/* Subtle shadows for depth */}
            <polygon
              points="-47,12 -4,24 -4,26 -47,14"
              fill="rgba(0,0,0,0.1)"
            />
            <polygon points="-4,24 39,12 39,14 -4,26" fill="rgba(0,0,0,0.05)" />

            {/* Gradients for the 3D cube faces */}
            <defs>
              <linearGradient id="topFace" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f7dc6f" />
                <stop offset="50%" stopColor="#f4d03f" />
                <stop offset="100%" stopColor="#f1c40f" />
              </linearGradient>

              <linearGradient id="leftFace" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8e44ad" />
                <stop offset="30%" stopColor="#9b59b6" />
                <stop offset="70%" stopColor="#5dade2" />
                <stop offset="100%" stopColor="#3498db" />
              </linearGradient>

              <linearGradient
                id="rightFace"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#ff8a50" />
                <stop offset="30%" stopColor="#ff6b35" />
                <stop offset="70%" stopColor="#e67e22" />
                <stop offset="100%" stopColor="#d35400" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Content positioned to match original layout */}
        <div className="absolute right-0 top-0 w-2/3 h-full p-2 sm:p-3 md:p-4 flex flex-col justify-between">
          {/* Main content area */}
          <div className="space-y-2 sm:space-y-3">
            {/* Organization name - responsive sizing that always fits on one line */}
            <div className="text-right xl:mb-10">
              <h1 className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-black text-gray-900 leading-tight tracking-tight text-center">
                Promised Land Orphanage, Inc.
              </h1>
              <div className="mt-1 space-y-0.5 text-gray-800 text-left ml-7 sm:ml-8 md:ml-10 lg:ml-12 xl:ml-20 ">
                <p className="text-xs sm:text-sm md:text-base font-bold lg:text-xl ">
                  Rollin Caristianos, Founder
                </p>
                <p className="text-xs sm:text-sm md:text-base font-semibold lg:text-xl ">
                  Collins Okode, Director, Kenya
                </p>
              </div>
            </div>

            {/* Contact information with proper spacing - moved significantly right */}
            <div className="space-y-1 sm:space-y-2 text-left ml-8 sm:ml-10 md:ml-14 lg:ml-16 xl:ml-32 ">
              <div className="flex items-center gap-1 sm:gap-2 text-gray-800">
                <Phone className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                <span className="text-xs sm:text-sm md:text-lg font-semibold">
                  501-318-8782
                </span>
              </div>

              <div className="flex items-center gap-1 sm:gap-2 text-gray-800">
                <Mail className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                <span className="text-xs sm:text-sm">
                  Rcaristianos21@hotmail.com
                </span>
              </div>

              <div className="flex items-center gap-1 sm:gap-2 text-blue-800">
                <MapPin className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                <span className="text-xs sm:text-sm font-medium">
                  www.promisedlandorphanage.com
                </span>
              </div>
            </div>
          </div>

          {/* Bottom section */}
          <div className="text-right space-y-1 sm:space-y-2">
            {/* Address */}
            <div className="text-xs text-gray-700">
              <p className="font-medium text-xs">
                Mail checks to: 133 Apple Bossom
              </p>
              <p className="font-medium text-xs">
                Place, Hot Springs, AR 71913
              </p>
            </div>

            {/* Tax exempt info */}
            <div className="text-xs text-gray-600 leading-tight">
              <p className="text-xs">
                A 501(c)(3) tax exempt non-profit charity reg. in the U.S. as{" "}
                <span className="font-semibold">EIN# 33-3736069</span>
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
