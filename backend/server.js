import initializeApp from "./app.js";
import cloudinary from "cloudinary";

// Debug: Log environment variables
console.log("Cloudinary Config Check:");
console.log("CLOUDINARY_CLIENT_NAME:", process.env.CLOUDINARY_CLIENT_NAME);
console.log("CLOUDINARY_CLIENT_API:", process.env.CLOUDINARY_CLIENT_API ? "Set" : "Not Set");
console.log("CLOUDINARY_CLIENT_SECRET:", process.env.CLOUDINARY_CLIENT_SECRET ? "Set" : "Not Set");

cloudinary.v2.config({
  cloud_name: process.env.CLOUDINARY_CLIENT_NAME,
  api_key: process.env.CLOUDINARY_CLIENT_API,
  api_secret: process.env.CLOUDINARY_CLIENT_SECRET,
});

const startServer = async () => {
  try {
    const app = await initializeApp();
    app.listen(process.env.PORT, () => {
      console.log(`Server running at port ${process.env.PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();