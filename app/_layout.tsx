import "../global.css";

import { useFonts } from "expo-font";
import { Stack } from "expo-router";

// NOTE: For exact typography match add the Poppins font files to
// `assets/fonts/` with these filenames: Poppins-Regular.ttf, Poppins-SemiBold.ttf, Poppins-Bold.ttf
// The app will fall back to system fonts if those files are not provided.
export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    "Poppins-Regular": require("../assets/fonts/Poppins-Regular.ttf"),
    "Poppins-SemiBold": require("../assets/fonts/Poppins-SemiBold.ttf"),
    "Poppins-Bold": require("../assets/fonts/Poppins-Bold.ttf"),
  });

  if (!fontsLoaded) return null;

  return <Stack />;
}
