import React from "react";
import { Image, Text, View } from "react-native";

const ProductCard = React.memo(({ product }) => {
  return (
    <View className='flex-row items-center border-2 border-amber-400 mx-3 px-1 my-4 rounded-xl bg-white shadow-lg'>
      <Image
        source={{ uri: product.image }}
        className='w-32 h-32 rounded-xl mr-3 my-3'
        resizeMode='cover'
      />
      <View className='flex-col ml-4 justify-start items-start'>
        <Text
          className='text-2xl font-extrabold text-blue-800 items-start justify-start '
          numberOfLines={0}
        >
          {product.name}
        </Text>
        <Text className='text-xl font-bold text-[#facb3f]'>
          ${product.price}
        </Text>
      </View>
    </View>
  );
});

ProductCard.displayName = "ProductCard";
export default ProductCard;
