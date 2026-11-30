
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const {origin, destination, stops = []} = await request.json();

    
    if (!origin || !destination || !Array.isArray(stops)) {
      return NextResponse.json(
        { error: "Origin and destination are required." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GOOGLE_MAPS_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Google Maps API key is missing." },
        { status: 500 }
      );
    }

    
    const googleResponse = await fetch(
      "https://routes.googleapis.com/directions/v2:computeRoutes",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": "routes.distanceMeters,routes.duration,routes.polyline.encodedPolyline",
        },
        body: JSON.stringify({
          origin: {address: origin},
          destination: {address: destination},
          intermediates: stops.map((stop: string) => ({
            address: stop,
          })),
          travelMode: "DRIVE",
        }),
      }
    );

    const data = await googleResponse.json();

    if (!googleResponse.ok) {
      return NextResponse.json(
        { error: data.error?.message || "Google Maps request failed." },
        { status: googleResponse.status }
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("Route API error:", error);

    return NextResponse.json(
      { error: "Failed to calculate route." },
      { status: 500 }
    );
  }
}
