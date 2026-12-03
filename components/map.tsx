"use client"

import { useEffect } from "react"
import {APIProvider, Map, Polyline, useMap, useMapsLibrary} from "@vis.gl/react-google-maps"


type RouteMapProps = {
    encodedPolyline: string
}

function RouteLine({ encodedPolyline }: RouteMapProps) {
    const map = useMap()
    const geometry = useMapsLibrary("geometry")

    useEffect(() => {
        if (!map || !geometry || !encodedPolyline) return

        const path = geometry.encoding.decodePath(encodedPolyline)

        if (path.length === 0) return

        const latitudes = path.map((point: {lat: () => number }) => point.lat())
        const longitudes = path.map((point: {lng: () => number }) => point.lng())

        map.fitBounds({north: Math.max(...latitudes), south: Math.min(...latitudes), east: Math.max(...longitudes), west: Math.min(...longitudes)}, 48)

    }, [map, geometry, encodedPolyline])

    if (!encodedPolyline) return null

    return (
        <Polyline encodedPath={encodedPolyline} strokeColor="#3851e1" strokeWeight={5} strokeOpacity={0.85}/>
    )
}

export default function RouteMap({ encodedPolyline }: RouteMapProps) {
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY

    if (!apiKey) {
        return <p>Google Maps API key is missing.</p>
    }

    return (
        <APIProvider apiKey={apiKey} libraries={["geometry"]}>
            <div style={{width: "100%", height: "500px"}}>
                <Map
                    defaultCenter={{ lat: 44.0, lng: -120.5 }}
                    defaultZoom={6}
                    style={{ width: "100%", height: "100%" }}
                    mapTypeControl={false}
                    streetViewControl={false}
                >
                    <RouteLine encodedPolyline={encodedPolyline} />
                </Map>
            </div>
        </APIProvider>
    )
}
