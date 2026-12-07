export type Route = {
    id: string;
    name: string;
    origin: string;
    destination: string;
    stops: string[];
    encoded_polyline: string;
    created_at: string;
};