// "use client";

// import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
// import "leaflet/dist/leaflet.css";
// import L from "leaflet";

// // Fix: Default marker for Leaflet in Next.js
// const defaultIcon = new L.Icon({
//     iconUrl:
//         "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
//     shadowUrl:
//         "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
//     iconSize: [25, 41],
//     iconAnchor: [12, 41],
// });

// const projectLocations = [
//     {
//         name: "Noida International Airport",
//         description: "India’s largest upcoming airport enhancing global connectivity.",
//         coords: [28.211, 77.602],
//     },
//     {
//         name: "Film City Project",
//         description: "A world-class hub for film production and entertainment.",
//         coords: [28.35, 77.52],
//     },
//     {
//         name: "Integrated Township (Sector 18)",
//         description: "Eco-friendly residential township by YEIDA.",
//         coords: [28.42, 77.53],
//     },
//     {
//         name: "Industrial Cluster (Sector 29)",
//         description: "MSME industrial cluster with plug-and-play facilities.",
//         coords: [28.38, 77.49],
//     },
//     {
//         name: "Metro Extension (Proposed)",
//         description: "Delhi–Jewar Metro connectivity under planning.",
//         coords: [28.5, 77.52],
//     },
// ];

// export default function MapPage() {
//     return (
//         <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
//             <div className="max-w-6xl mx-auto text-center mb-8">
//                 <h1 className="text-4xl font-bold text-gray-900 mb-4">
//                     YEIDA Project Map
//                 </h1>
//                 <p className="text-lg text-gray-600 max-w-3xl mx-auto">
//                     Explore major YEIDA projects and upcoming developments across NCR on
//                     an interactive map. Click on markers to learn more about each project.
//                 </p>
//             </div>

//             {/* Map Section */}
//             <div className="max-w-6xl mx-auto rounded-2xl overflow-hidden shadow-lg">
//                 <MapContainer
//                     center={[28.35, 77.52]}
//                     zoom={11}
//                     scrollWheelZoom={true}
//                     style={{ height: "600px", width: "100%" }}
//                 >
//                     {/* Base Map Tiles */}
//                     <TileLayer
//                         attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
//                         url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//                     />

//                     {/* Project Markers */}
//                     {projectLocations.map((project, idx) => (
//                         <Marker
//                             key={idx}
//                             position={project.coords as [number, number]}
//                             icon={defaultIcon as L.Icon} // ✅ Type assertion fix
//                         >
//                             <Popup>
//                                 <div>
//                                     <h2 className="font-semibold">{project.name}</h2>
//                                     <p className="text-sm text-gray-700">
//                                         {project.description}
//                                     </p>
//                                 </div>
//                             </Popup>
//                         </Marker>
//                     ))}
//                 </MapContainer>
//             </div>
//         </div>
//     );
// }

// app/map/page.tsx

"use client";

export default function MapPage() {
    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">
                    YEIDA Project Map
                </h1>
                <p className="text-lg text-gray-600 mb-8">
                    The interactive project map is under development.
                    Soon you will be able to explore all major YEIDA projects,
                    including Noida International Airport, Film City, and Industrial Clusters,
                    directly on this page.
                </p>
                <div className="bg-white rounded-2xl shadow-lg p-8">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                        Upcoming Feature
                    </h2>
                    <p className="text-gray-700">
                        Our team is working to integrate an interactive map experience.
                        Stay tuned to visualize project locations and connectivity in real-time.
                    </p>
                </div>
            </div>
        </div>
    );
}
