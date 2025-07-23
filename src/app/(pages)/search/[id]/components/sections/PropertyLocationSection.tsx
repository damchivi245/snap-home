import Loading from "@/components/Loading";
import { Compass, MapPin } from "lucide-react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import React, { useEffect, useRef } from "react";

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN as string;

const PropertyLocationSection = ({
  property,
  isLoading,
  isError,
}: PropertySectionProps) => {
  const mapContainerRef = useRef(null);

  useEffect(() => {
    if (isLoading || isError || !property) return;

    const map = new mapboxgl.Map({
      language: "vi",
      container: mapContainerRef.current!,
      style: "mapbox://styles/mapbox/outdoors-v12",
      center: [
        property.location.coordinates.longitude,
        property.location.coordinates.latitude,
      ],
      zoom: 9,
      projection: "globe",
      pitch: 45,
      bearing: -30,
    });
    map.on("style.load", () => {
      map.setFog({});

      map.addSource("mapbox-dem", {
        type: "raster-dem",
        url: "mapbox://mapbox.terrain-rgb",
        tileSize: 512,
        maxzoom: 14,
      });

      map.setTerrain({ source: "mapbox-dem", exaggeration: 1.5 });
      map.addLayer({
        id: "3d-buildings",
        source: "composite",
        "source-layer": "building",
        filter: ["==", "extrude", "true"],
        type: "fill-extrusion",
        minzoom: 15,
        paint: {
          "fill-extrusion-color": "#aaa",

          // Chiều cao và base của tòa nhà
          "fill-extrusion-height": ["get", "height"],
          "fill-extrusion-base": ["get", "min_height"],
          "fill-extrusion-opacity": 0.6,
        },
      });

      map.addLayer({
        id: "sky",
        type: "sky",
        paint: {
          "sky-type": "atmosphere",
          "sky-atmosphere-sun": [0.0, 0.0],
          "sky-atmosphere-sun-intensity": 15,
        },
      });
    });
    const marker = new mapboxgl.Marker()
      .setLngLat([
        property.location.coordinates.longitude,
        property.location.coordinates.latitude,
      ])
      .addTo(map);

    const markerElement = marker.getElement();
    const path = markerElement.querySelector("path[fill='#3FB1CE']");
    if (path) path.setAttribute("fill", "#000000");

    return () => map.remove();
  }, [property, isError, isLoading]);

  if (isLoading)
    return (
      <>
        <Loading />
      </>
    );
  if (isError || !property) {
    return <>Property not Found</>;
  }

  return (
    <div className="py-16 w-full">
      <h3 className="text-xl font-semibold text-primary-800 dark:text-primary-100">
        Map and Location
      </h3>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center text-sm text-primary-500 mt-2 w-full">
        <div className="flex items-center flex-col md:flex-row text-gray-500">
          <div className="flex gap-1 items-center">
            <MapPin className="w-4 h-4 mr-1 text-gray-700" />
            <span>Property Address:</span>
          </div>
          <span className="ml-0 md:ml-2 font-semibold text-gray-700 text-center md:text-left">
            {property.location?.address || "Address not available"}
          </span>
        </div>

        <a
          href={`https://maps.google.com/?q=${encodeURIComponent(
            property.location?.address || ""
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex justify-center md:justify-between items-center hover:underline gap-2 text-primary-600 mt-2 md:mt-0"
        >
          <Compass className="w-5 h-5" />
          Get Directions
        </a>
      </div>

      <div
        className="relative mt-4 h-[300px] rounded-lg overflow-hidden"
        ref={mapContainerRef}
      />
    </div>
  );
};

export default PropertyLocationSection;
