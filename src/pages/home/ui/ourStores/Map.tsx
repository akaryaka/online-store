import {
  YMap,
  YMapDefaultFeaturesLayer,
  YMapDefaultSchemeLayer,
  YMapMarker,
} from "@/entities/map/map";
// import from "."

interface MapProps {
  centerLang: number;
  centerLat: number;
  coordLang: number;
  coordLat: number;
}

export const Map = ({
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
          <div style={{ width: "10px", height: "10px", background: "red" }}>
            {/* <img src={} alt="" /> */}
          </div>
        </YMapMarker>
      </YMap>
    </>
  );
};
