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

// center: [37.588144, 55.733842];

export const Map = ({
  centerLang,
  centerLat,
  coordLang,
  coordLat,
}: MapProps) => {
  return (
    <>
      <YMap
        location={{ center: [centerLang, centerLat], zoom: 9 }}
        mode="vector"
      >
        <YMapDefaultSchemeLayer />
        <YMapDefaultFeaturesLayer />
        <YMapMarker coordinates={[coordLang, coordLat]} draggable={true}>
          <section>
            <h1>You can drag this header</h1>
          </section>
        </YMapMarker>
      </YMap>
    </>
  );
};
