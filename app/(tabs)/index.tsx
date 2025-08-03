import EditScreenInfo from '@/components/EditScreenInfo';
import { View } from '@/components/Themed';
import { Text } from 'react-native';



export default function TabOneScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl font-bold text-blue-500">
        Welcome to Nativewind!
      </Text>
      <EditScreenInfo path="app/(tabs)/index.tsx" />
    </View>
  );
}
