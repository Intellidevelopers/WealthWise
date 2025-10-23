import React from "react";
import { View, Text } from "react-native";

const ExploreServices = () => {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-3xl font-bold text-gray-800">Coming Soon</Text>
      <Text className="text-gray-500 mt-2 text-base">
        Stay tuned for live streaming sessions.
      </Text>
    </View>
  );
};

export default ExploreServices;


// import React, { useEffect, useState, useCallback } from "react";
// import {
//   View,
//   Text,
//   Image,
//   ScrollView,
//   TouchableOpacity,
//   FlatList,
//   ActivityIndicator,
//   RefreshControl,
// } from "react-native";
// import { useNavigation, useFocusEffect } from "@react-navigation/native";
// import { MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
// import { getActiveLives } from "../api/auth.api";

// const ExploreServices = () => {
//   const navigation = useNavigation<any>();
//   const [activeLives, setActiveLives] = useState<any[]>([]);
//   const [loadingLives, setLoadingLives] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);

//   // 🔹 Fetch active live sessions
//   const fetchActiveLives = async () => {
//     try {
//       setLoadingLives(true);
//       const lives = await getActiveLives();
//       setActiveLives(lives || []);
//     } catch (err) {
//       console.log("❌ Error fetching active lives:", err);
//     } finally {
//       setLoadingLives(false);
//       setRefreshing(false);
//     }
//   };

//   // 🔹 Refresh on screen focus
//   useFocusEffect(
//     useCallback(() => {
//       fetchActiveLives();
//     }, [])
//   );

//   const onRefresh = useCallback(() => {
//     setRefreshing(true);
//     fetchActiveLives();
//   }, []);

//   return (
//     <View className="flex-1 bg-white pt-14">
//       <ScrollView
//         refreshControl={
//           <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={["#9333ea"]} />
//         }
//         contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 40 }}
//       >
//         <Text className="text-3xl font-bold mb-2 text-black">Live Streaming</Text>
//         <Text className="text-gray-500 mb-6 text-base">
//           Join ongoing sessions hosted by instructors.
//         </Text>

//         {loadingLives ? (
//           <View className="items-center justify-center py-10">
//             <ActivityIndicator size="large" color="#9333ea" />
//           </View>
//         ) : activeLives.length === 0 ? (
//           <View className="items-center justify-center py-10">
//             <MaterialIcons name="videocam-off" size={40} color="#aaa" />
//             <Text className="text-gray-500 mt-2">No live sessions currently active</Text>
//           </View>
//         ) : (
//           <FlatList
//             data={activeLives}
//             horizontal
//             showsHorizontalScrollIndicator={false}
//             keyExtractor={(item) => item._id}
//             renderItem={({ item }) => (
//               <TouchableOpacity
//                 activeOpacity={0.9}
//                 onPress={() => {
//                   console.log("▶️ Navigating to Live:", item.streamKey);
//                   navigation.navigate("Live", {
//                     sessionId: item._id,
//                     streamKey: item.streamKey,
//                   });
//                 }}
//                 className="mr-4 bg-white rounded-3xl shadow-lg w-72 overflow-hidden"
//               >
//                 {/* Thumbnail */}
//                 <View>
//                   <Image
//                     source={{
//                       uri:
//                         item.thumbnail ||
//                         "https://via.placeholder.com/400x250.png?text=Live+Class",
//                     }}
//                     className="h-44 w-full rounded-t-3xl"
//                   />

//                   {/* LIVE Badge */}
//                   <View className="absolute top-3 left-3 bg-red-600 px-3 py-1 rounded-full">
//                     <Text className="text-white text-xs font-bold uppercase">LIVE</Text>
//                   </View>

//                   {/* Viewer Count */}
//                   <View className="absolute bottom-3 right-3 bg-black/60 px-2 py-1 rounded-full flex-row items-center">
//                     <MaterialCommunityIcons name="eye" size={14} color="white" />
//                     <Text className="text-white text-xs ml-1">{item.viewers || 0}</Text>
//                   </View>
//                 </View>

//                 {/* Info */}
//                 <View className="p-4">
//                   <Text className="text-lg font-semibold text-black" numberOfLines={1}>
//                     {item.title}
//                   </Text>
//                   <Text className="text-gray-600 text-sm mt-1">
//                     {item.instructor?.firstName} {item.instructor?.lastName}
//                   </Text>
//                   {item.description ? (
//                     <Text className="text-gray-500 text-xs mt-1" numberOfLines={2}>
//                       {item.description}
//                     </Text>
//                   ) : null}
//                 </View>
//               </TouchableOpacity>
//             )}
//           />
//         )}
//       </ScrollView>
//     </View>
//   );
// };

// export default ExploreServices;
