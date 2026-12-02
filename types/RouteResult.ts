
export type RouteResult = {
    routes?: {
        distanceMeters?: number
        duration?: string
        polyline?: {
            encodedPolyline?: string
        }
    }[] 
}