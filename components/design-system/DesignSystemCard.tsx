import React from "react";
import { Text, View } from "react-native";

export default function DesignSystemCard() {
  return (
    <View className="p-4 bg-white rounded-card shadow-card">
      <Text className="text-h1 font-poppins text-lingua-deep">Poppins</Text>
      <Text className="mt-2 text-h3 text-neutral-muted">
        Font family — Poppins
      </Text>

      <View className="mt-6">
        <Text className="text-h4 font-poppins text-neutral-text">Colors</Text>
        <View className="flex-row mt-3 space-x-3">
          <View
            className="w-12 h-12 rounded-md"
            style={{ backgroundColor: "#6C4EF5" }}
          />
          <View
            className="w-12 h-12 rounded-md"
            style={{ backgroundColor: "#5B3BF6" }}
          />
          <View
            className="w-12 h-12 rounded-md"
            style={{ backgroundColor: "#4D8BFF" }}
          />
          <View
            className="w-12 h-12 rounded-md"
            style={{ backgroundColor: "#21C16B" }}
          />
        </View>
      </View>
    </View>
  );
}
