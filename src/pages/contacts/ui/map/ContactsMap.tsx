import {
  YMap,
  YMapDefaultFeaturesLayer,
  YMapDefaultSchemeLayer,
  YMapMarker,
} from "@/entities/map/map";

interface MapProps {
  centerLang: number;
  centerLat: number;
  coordLang: number;
  coordLat: number;
}

export const ContactsMap = ({
  centerLang,
  centerLat,
  coordLang,
  coordLat,
}: MapProps) => {
  return (
    <>
      <YMap
        location={{ center: [centerLang, centerLat], zoom: 12 }}
        mode="vector"
      >
        <YMapDefaultSchemeLayer />
        <YMapDefaultFeaturesLayer />
        <YMapMarker coordinates={[coordLang, coordLat]} draggable={false}>
          <div className="w-[15px] h-[15px] bg-primary rounded-[100%]"></div>
        </YMapMarker>
      </YMap>
    </>
  );
};
