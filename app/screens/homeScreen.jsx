import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Products } from "../../data";
import ProductCard from "../screens/productCard";

function HomeScreen() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const task = setTimeout(() => {
      setProducts(Products);
      setLoading(false);
    }, 1000);
    return () => clearTimeout(task);
  }, []);

  const toggleItemCount = useCallback(() => {
    setShowAll((prev) => !prev);
  }, []);

  const keyExtractor = useCallback((item) => item.id.toString(), []);

  const renderItem = useCallback(
    ({ item }) => <ProductCard product={item} />,
    []
  );

  if (loading) {
    return (
      <View>
        <ActivityIndicator />
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView className='flex-1 bg-amber-100'>
      <TouchableOpacity onPress={toggleItemCount}>
        <Text className='pl-3 text-bold text-xl'>
          {showAll ? " Show 10 Items" : " Show 20 Items"}
        </Text>
      </TouchableOpacity>
      <FlatList
        data={showAll ? products : products.slice(0, 10)}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        windowSize={10}
        showsVerticalScrollIndicator={false}
        removeClippedSubviews={true}
        updateCellsBatchingPeriod={50}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        ListEmptyComponent={
          <View className='flex-1 justify-center items-center p-8'>
            <Text className='text-gray-500 text-lg'>No products found</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

export default HomeScreen;
