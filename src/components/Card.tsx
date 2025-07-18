"use client";

import {
  Bath,
  Bed,
  Heart,
  HomeIcon as House,
  Star,
  MapPin,
  Calendar,
  Shield,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface CardProps {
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

const Card = ({
  property,
  isFavorite,
  onFavoriteToggle,
  showFavoriteButton = true,
  propertyLink,
}: CardProps) => {
  const [imgSrc, setImgSrc] = useState(
    property.photoUrls?.[0] || "/placeholder.svg?height=200&width=300"
  );

  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 w-full mb-5 group">
      {/* Image Section */}
      <div className="relative overflow-hidden">
        <div className="w-full h-48 relative">
          <Image
            src={imgSrc || "/placeholder.svg"}
            alt={property.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            onError={() => setImgSrc("/placeholder.svg?height=200&width=300")}
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        {/* Property Features */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {property.isPetsAllowed && (
            <span className="bg-primary text-primary-foreground text-xs font-semibold px-3 py-1.5 rounded-full shadow-md backdrop-blur-sm">
              Cho phép thú cưng
            </span>
          )}
          {property.isParkingIncluded && (
            <span className="bg-primary text-primary-foreground text-xs font-semibold px-3 py-1.5 rounded-full shadow-md backdrop-blur-sm">
              Có chỗ đậu xe
            </span>
          )}
        </div>

        {/* Favorite Button */}
        {showFavoriteButton && (
          <button
            className="absolute top-4 right-4 bg-background/90 hover:bg-background backdrop-blur-sm rounded-full p-2.5 cursor-pointer shadow-md transition-all duration-200 hover:scale-110"
            onClick={onFavoriteToggle}
          >
            <Heart
              className={`w-5 h-5 transition-colors ${
                isFavorite
                  ? "text-destructive fill-destructive"
                  : "text-muted-foreground hover:text-destructive"
              }`}
            />
          </button>
        )}

        {/* Verified Badge */}
        <div className="absolute bottom-4 right-4 bg-background/90 backdrop-blur-sm rounded-full p-2 shadow-md">
          <Shield className="w-4 h-4 text-primary" />
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6">
        {/* Title and Location */}
        <div className="mb-4">
          <h2 className="text-xl font-bold mb-2 text-foreground line-clamp-1">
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
          <div className="flex items-center text-muted-foreground text-sm">
            <MapPin className="w-4 h-4 mr-1.5 text-primary" />
            <span className="line-clamp-1">
              {property?.location?.address}, {property?.location?.city}
            </span>
          </div>
        </div>

        {/* Rating and Price */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center">
            <div className="flex items-center bg-accent px-2.5 py-1 rounded-lg">
              <Star className="w-4 h-4 text-primary mr-1 fill-current" />
              <span className="font-semibold text-foreground text-sm">
                {property.averageRating.toFixed(1)}
              </span>
            </div>
            <span className="text-muted-foreground text-sm ml-2">
              ({property.numberOfReviews} đánh giá)
            </span>
          </div>
        </div>
        <div className="text-left">
          <p className="text-2xl font-bold text-foreground">
            {property.pricePerMonth.toLocaleString("vi-VN")}₫
            <span className="text-muted-foreground text-sm"> /tháng</span>
          </p>
        </div>
        {/* Divider */}
        <div className="w-full h-px bg-border mb-4"></div>

        {/* Property Details */}
        <div className="grid grid-cols-3 gap-4">
          <div className="flex flex-col items-center p-3 bg-accent/50 rounded-xl">
            <Bed className="w-5 h-5 text-primary mb-1" />
            <span className="text-sm font-semibold text-foreground">
              {property.beds}
            </span>
            <span className="text-xs text-muted-foreground">Phòng ngủ</span>
          </div>
          <div className="flex flex-col items-center p-3 bg-accent/50 rounded-xl">
            <Bath className="w-5 h-5 text-primary mb-1" />
            <span className="text-sm font-semibold text-foreground">
              {property.baths}
            </span>
            <span className="text-xs text-muted-foreground">Phòng tắm</span>
          </div>
          <div className="flex flex-col items-center p-3 bg-accent/50 rounded-xl">
            <House className="w-5 h-5 text-primary mb-1" />
            <span className="text-sm font-semibold text-foreground">
              {property.squareFeet}
            </span>
            <span className="text-xs text-muted-foreground">m²</span>
          </div>
        </div>

        {/* Quick Info */}
        <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center">
            <Calendar className="w-3 h-3 mr-1" />
            <span>Có sẵn ngay</span>
          </div>
          <div className="flex items-center">
            <Shield className="w-3 h-3 mr-1 text-primary" />
            <span>Đã xác minh</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
