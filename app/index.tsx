import { SafeAreaView } from "react-native-safe-area-context";
import "./global.css";
import HomeScreen from "./screens/homeScreen";

export default function Index() {
  return (
    <SafeAreaView className='flex-1 justify-center items-center bg-white'>
      <HomeScreen />
    </SafeAreaView>
  );
}
