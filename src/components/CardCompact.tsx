"use client";

import {
  Bath,
  Bed,
  Heart,
  HomeIcon as House,
  Star,
  MapPin,
  Shield,
  Calendar,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface CardCompactProps {
  property: {
    name: string;
    photoUrls?: string[];
    isPetsAllowed?: boolean;
    isParkingIncluded?: boolean;
    location?: {
      address: string;
      city: string;
    };
    averageRating: number;
    numberOfReviews: number;
    pricePerMonth: number;
    beds: number;
    baths: number;
    squareFeet: number;
  };
  isFavorite?: boolean;
  onFavoriteToggle?: () => void;
  showFavoriteButton?: boolean;
  propertyLink?: string;
}

const CardCompact = ({
  property,
  isFavorite,
  onFavoriteToggle,
  showFavoriteButton = true,
  propertyLink,
}: CardCompactProps) => {
  const [imgSrc, setImgSrc] = useState(
    property.photoUrls?.[0] || "/placeholder.svg?height=160&width=200"
  );

  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 w-full flex h-40 mb-4 group">
      {/* Image Section */}
      <div className="relative w-2/5 overflow-hidden">
        <Image
          src={imgSrc || "/placeholder.svg"}
          alt={property.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 40vw, (max-width: 1200px) 20vw, 15vw"
          onError={() => setImgSrc("/placeholder.svg?height=160&width=200")}
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Property Features */}
        <div className="absolute bottom-2 left-2 flex flex-col gap-1">
          {property.isPetsAllowed && (
            <span className="bg-primary text-primary-foreground text-xs font-medium px-2 py-0.5 rounded-full shadow-sm">
              Thú cưng
            </span>
          )}
          {property.isParkingIncluded && (
            <span className="bg-primary text-primary-foreground text-xs font-medium px-2 py-0.5 rounded-full shadow-sm">
              Đậu xe
            </span>
          )}
        </div>

        {/* Verified Badge */}
        <div className="absolute top-2 left-2 bg-background/90 backdrop-blur-sm rounded-full p-1.5 shadow-sm">
          <Shield className="w-3 h-3 text-primary" />
        </div>
      </div>

      {/* Content Section */}
      <div className="w-3/5 p-4 flex flex-col justify-between">
        {/* Header */}
        <div className="flex-1">
          <div className="flex justify-between items-start mb-2">
            <h2 className="text-lg font-bold text-foreground line-clamp-1 flex-1 mr-2">
              {propertyLink ? (
                <Link
                  href={propertyLink}
                  className="hover:text-primary transition-colors duration-200"
                  scroll={false}
                >
                  {property.name}
                </Link>
              ) : (
                property.name
              )}
            </h2>
            {showFavoriteButton && (
              <button
                className="bg-accent hover:bg-accent/80 rounded-full p-1.5 transition-all duration-200 hover:scale-110 flex-shrink-0"
                onClick={onFavoriteToggle}
              >
                <Heart
                  className={`w-4 h-4 transition-colors ${
                    isFavorite
                      ? "text-destructive fill-destructive"
                      : "text-muted-foreground hover:text-destructive"
                  }`}
                />
              </button>
            )}
          </div>

          {/* Location */}
          <div className="flex items-center text-muted-foreground text-sm mb-2">
            <MapPin className="w-3 h-3 mr-1 text-primary flex-shrink-0" />
            <span className="line-clamp-1">
              {property?.location?.address}, {property?.location?.city}
            </span>
          </div>

          {/* Rating */}
          <div className="flex items-center mb-3">
            <div className="flex items-center bg-accent px-2 py-1 rounded-lg">
              <Star className="w-3 h-3 text-primary mr-1 fill-current" />
              <span className="font-semibold text-foreground text-sm">
                {property.averageRating.toFixed(1)}
              </span>
            </div>
            <span className="text-muted-foreground text-xs ml-2">
              ({property.numberOfReviews} đánh giá)
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-between items-end">
          {/* Property Details */}
          <div className="flex gap-3 text-muted-foreground">
            <div className="flex items-center">
              <Bed className="w-4 h-4 mr-1 text-primary" />
              <span className="text-sm font-medium text-foreground">
                {property.beds}
              </span>
            </div>
            <div className="flex items-center">
              <Bath className="w-4 h-4 mr-1 text-primary" />
              <span className="text-sm font-medium text-foreground">
                {property.baths}
              </span>
            </div>
            <div className="flex items-center">
              <House className="w-4 h-4 mr-1 text-primary" />
              <span className="text-sm font-medium text-foreground">
                {property.squareFeet}
              </span>
            </div>
          </div>

          {/* Price */}
          <div className="text-right">
            <p className="text-lg font-bold text-foreground">
              {property.pricePerMonth.toLocaleString("vi-VN")}₫
            </p>
            <span className="text-muted-foreground text-xs">/tháng</span>
          </div>
        </div>

        {/* Quick Status */}
        <div className="flex items-center justify-between mt-2 pt-2 border-t border-border">
          <div className="flex items-center text-xs text-muted-foreground">
            <Calendar className="w-3 h-3 mr-1" />
            <span>Có sẵn ngay</span>
          </div>
          <div className="flex items-center text-xs text-primary">
            <Shield className="w-3 h-3 mr-1" />
            <span>Đã xác minh</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardCompact;
